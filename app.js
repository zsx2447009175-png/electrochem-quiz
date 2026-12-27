(function () {
  const DATA = window.ELECTROCHEM_DATA;
  const STORAGE_KEY = "electrochem_quest_v2";

  const SYMBOLS = ["⁺", "⁻", "₂", "₃", "₄", "ₓ", "⇌", "→", "φ", "η", "Δ", "~"];

  const defaultState = () => ({
    view: "home", // 'home' | 'stage' | 'mistakes'
    mistakeFilter: "all",
    isMasked: false,
    currentStageId: 1,
    completedStages: {}, // { [stageId]: { bestScore, total, stars } }
    questionStats: {}, // { [qId]: { attempts, correct } }
    mistakes: {}, // { [qId]: { id, userAnswer, wrongCount, updatedAt } }
    session: null
  });

  let state = loadState();
  let activeBlankInput = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        view: "home",
        session: null
      });
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      const toSave = {
        mistakeFilter: state.mistakeFilter,
        isMasked: state.isMasked,
        currentStageId: state.currentStageId,
        completedStages: state.completedStages,
        questionStats: state.questionStats,
        mistakes: state.mistakes
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getStageQuestions(stageId) {
    return DATA.questions.filter((q) => q.stageId === stageId);
  }

  function getQuestionById(qId) {
    return DATA.questions.find((q) => q.id === qId);
  }

  function getStageById(stageId) {
    return DATA.stages.find((s) => s.id === stageId);
  }

  function normalizeText(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/[～〜]/g, "~")
      .replace(/[－—–]/g, "-")
      .replace(/[：]/g, ":")
      .replace(/[（]/g, "(")
      .replace(/[）]/g, ")")
      .replace(/₀/g, "0")
      .replace(/₁/g, "1")
      .replace(/₂/g, "2")
      .replace(/₃/g, "3")
      .replace(/₄/g, "4")
      .replace(/ₓ/g, "x")
      .replace(/⁺/g, "+")
      .replace(/⁻/g, "-");
  }

  function checkBlankAnswer(userValue, blank) {
    const normUser = normalizeText(userValue);
    if (!normUser) return false;
    return blank.accept.some((acc) => normalizeText(acc) === normUser);
  }

  function calcStars(correctCount, totalCount) {
    if (totalCount === 0) return 0;
    const rate = correctCount / totalCount;
    if (rate >= 1) return 3;
    if (rate >= 0.85) return 2;
    if (rate >= 0.7) return 1;
    return 0;
  }

  function getMasteredCount() {
    let count = 0;
    for (const q of DATA.questions) {
      const stat = state.questionStats[q.id];
      if (stat && stat.correct > 0) count++;
    }
    return count;
  }

  function getAccuracyText() {
    let attempts = 0;
    let correct = 0;
    Object.values(state.questionStats).forEach((s) => {
      attempts += s.attempts || 0;
      correct += s.correct || 0;
    });
    if (attempts === 0) return "--";
    return Math.round((correct / attempts) * 100) + "%";
  }

  function updateHeader() {
    const totalQ = DATA.questions.length;
    const mastered = getMasteredCount();
    const mistakeCount = Object.keys(state.mistakes).length;

    document.getElementById("navMastered").textContent = String(mastered);
    document.getElementById("navTotalQ").textContent = String(totalQ);
    document.getElementById("navAccuracy").textContent = getAccuracyText();

    const badge = document.getElementById("mistakeCountNav");
    badge.textContent = String(mistakeCount);
    badge.classList.toggle("is-zero", mistakeCount === 0);

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const view = btn.dataset.view;
      const isActive =
        (view === "home" && (state.view === "home" || (state.view === "stage" && state.session && state.session.mode === "stage"))) ||
        (view === "mistakes" && (state.view === "mistakes" || (state.view === "stage" && state.session && state.session.mode === "mistakes")));
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderStars(count) {
    let html = '<span class="stage-stars" aria-label="星级评价">';
    for (let i = 1; i <= 3; i++) {
      html += `<span class="${i <= count ? "star-on" : "star-off"}">${i <= count ? "★" : "☆"}</span>`;
    }
    html += "</span>";
    return html;
  }

  function enterChallenge(stageId) {
    const targetId = stageId || state.currentStageId || 1;
    const questions = getStageQuestions(targetId);
    state.view = "stage";
    state.session = {
      mode: "stage",
      stageId: targetId,
      phase: "study", // Always warm up knowledge before quiz
      questions,
      index: 0,
      selectedChoice: null,
      blankValues: [],
      submitted: false,
      lastCorrect: false,
      correctCount: 0
    };
    initCurrentQuestionInputs();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startMistakesQuiz(filterStage) {
    const list = getFilteredMistakeQuestions(filterStage);
    if (list.length === 0) return;
    state.view = "stage";
    state.session = {
      mode: "mistakes",
      stageId: null,
      phase: "quiz",
      questions: list,
      index: 0,
      selectedChoice: null,
      blankValues: [],
      submitted: false,
      lastCorrect: false,
      correctCount: 0
    };
    initCurrentQuestionInputs();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initCurrentQuestionInputs() {
    const sess = state.session;
    if (!sess || sess.phase !== "quiz") return;
    const q = sess.questions[sess.index];
    if (!q) return;
    sess.selectedChoice = null;
    sess.submitted = false;
    sess.lastCorrect = false;
    sess.blankValues = q.type === "fill" ? q.blanks.map(() => "") : [];
    activeBlankInput = null;
  }

  function getFilteredMistakeQuestions(filterStage) {
    const ids = Object.keys(state.mistakes);
    const qs = ids.map(getQuestionById).filter(Boolean);
    if (!filterStage || filterStage === "all") return qs;
    const sId = Number(filterStage);
    return qs.filter((q) => q.stageId === sId);
  }

  function render() {
    updateHeader();
    const main = document.getElementById("appMain");
    if (state.view === "home") {
      renderHomeView(main);
    } else if (state.view === "stage") {
      renderStageView(main);
    } else if (state.view === "mistakes") {
      renderMistakesView(main);
    }
  }

  /* ==================== UNIFIED SINGLE-ENTRY HOME VIEW ==================== */
  function renderHomeView(container) {
    const totalQ = DATA.questions.length;
    const mastered = getMasteredCount();
    const pct = totalQ ? Math.round((mastered / totalQ) * 100) : 0;
    const allCleared = Object.keys(state.completedStages).length >= DATA.stages.length;
    const curStage = getStageById(state.currentStageId) || DATA.stages[0];
    const curQs = getStageQuestions(curStage.id);
    const fillCount = curQs.filter((q) => q.type === "fill").length;
    const choiceCount = curQs.filter((q) => q.type === "choice").length;
    const examCount = curQs.filter((q) => q.level === "模拟考题").length;

    const milestonesHtml = DATA.stages
      .map((s) => {
        const done = Boolean(state.completedStages[s.id]);
        const isCurrent = s.id === curStage.id && !done;
        const cls = done ? "is-done" : isCurrent ? "is-current" : "";
        return `
          <div class="milestone-step ${cls}">
            <div class="milestone-bar"></div>
            <div class="milestone-code">${s.code}${done ? " · 已通关" : isCurrent ? " · 当前" : ""}</div>
            <div class="milestone-name">${escapeHtml(s.title)}</div>
          </div>
        `;
      })
      .join("");

    const ctaText = allCleared
      ? "重新从第一关开始闯关 →"
      : state.currentStageId === 1 && Object.keys(state.questionStats).length === 0
      ? "开始闯关（先看考点再做题）→"
      : `继续闯关：进入${curStage.code} →`;

    const hasProgress = Object.keys(state.completedStages).length > 0 || Object.keys(state.questionStats).length > 0;

    container.innerHTML = `
      <div class="entry-shell">
        <section class="entry-card">
          <h1 class="entry-title">电化学进阶答题闯关</h1>
          <p class="entry-desc">
            共 4 关 ${totalQ} 题，从核心基础逐步进阶到综合模拟考题。每次进入关卡都会先带你熟悉本关知识点，再开始做题；每题提交后立即显示答案和详细解析。
          </p>

          <div class="milestone-track" aria-label="闯关路线">
            ${milestonesHtml}
          </div>

          <div class="current-stage-info">
            <div class="current-stage-title">
              ${allCleared ? "已打通全部 4 关" : `下一站：${curStage.code} · ${escapeHtml(curStage.title)}`}
            </div>
            <div class="current-stage-meta">
              ${
                allCleared
                  ? `累计掌握 ${mastered} / ${totalQ} 题（${pct}%），可点击下方重新挑战或前往错题本巩固`
                  : `本关共 ${curQs.length} 题（填空 ${fillCount} 题 / 选择 ${choiceCount} 题，含模拟考题 ${examCount} 道）· 总体已掌握 ${mastered} / ${totalQ} 题`
              }
            </div>
            <div class="progress-track" style="margin-top: 0.45rem;">
              <div class="progress-fill" style="width: ${pct}%"></div>
            </div>
          </div>

          <div class="entry-cta-row">
            <button type="button" class="btn btn-primary entry-cta-main" id="singleEntryBtn">${ctaText}</button>
            ${
              hasProgress && !allCleared && state.currentStageId > 1
                ? `<button type="button" class="btn btn-ghost btn-sm" id="restartFromOneBtn">从第 1 关重新开始</button>`
                : ""
            }
          </div>
        </section>
      </div>
    `;

    document.getElementById("singleEntryBtn").addEventListener("click", () => {
      if (allCleared) {
        state.currentStageId = 1;
        saveState();
        enterChallenge(1);
      } else {
        enterChallenge(curStage.id);
      }
    });

    const restartBtn = document.getElementById("restartFromOneBtn");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        enterChallenge(1);
      });
    }
  }

  /* ==================== STAGE VIEW (STUDY -> QUIZ -> SUMMARY) ==================== */
  function renderStageView(container) {
    const sess = state.session;
    if (!sess) {
      state.view = "home";
      render();
      return;
    }

    if (sess.mode === "mistakes") {
      if (sess.phase === "summary") {
        renderSummaryPhase(container);
      } else {
        renderQuizPhase(container);
      }
      return;
    }

    const stage = getStageById(sess.stageId);
    const barHtml = `
      <div class="stage-bar">
        <button type="button" class="btn btn-secondary btn-sm" id="backHomeBtn">← 返回首页</button>
        <span class="stage-step-label">${stage.code} · ${escapeHtml(stage.title)}</span>
        ${
          sess.phase === "quiz"
            ? `<button type="button" class="btn btn-ghost btn-sm" id="reviewStudyBtn">查看本关考点</button>`
            : `<span></span>`
        }
      </div>
    `;

    if (sess.phase === "study") {
      container.innerHTML = barHtml + buildStudyHtml(stage);
      bindStudyEvents(container);
    } else if (sess.phase === "quiz") {
      container.innerHTML = barHtml;
      const quizWrap = document.createElement("div");
      container.appendChild(quizWrap);
      renderQuizPhase(quizWrap, true);
    } else {
      container.innerHTML = barHtml;
      const sumWrap = document.createElement("div");
      container.appendChild(sumWrap);
      renderSummaryPhase(sumWrap, true);
    }

    document.getElementById("backHomeBtn").addEventListener("click", () => {
      state.view = "home";
      state.session = null;
      render();
    });

    const reviewBtn = document.getElementById("reviewStudyBtn");
    if (reviewBtn) {
      reviewBtn.addEventListener("click", () => {
        sess.phase = "study";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function buildStudyHtml(stage) {
    const cardsHtml = stage.studyCards
      .map(
        (card) => `
        <article class="k-card">
          <h2 class="k-card-title">${escapeHtml(card.title)}</h2>
          <ul class="k-points">
            ${card.points.map((p) => `<li>${p}</li>`).join("")}
          </ul>
          ${card.table || ""}
          ${card.diagram || ""}
        </article>
      `
      )
      .join("");

    return `
      <section class="section-head">
        <div>
          <h1 class="section-title">先熟悉本关核心考点</h1>
          <p class="section-desc">${escapeHtml(stage.subtitle)}。浏览完以下重点与图解后，即可开始做题。</p>
        </div>
      </section>

      <div class="study-intro">
        <p>小技巧：打开右侧开关可遮挡关键词自测，点击任意词块即可单独查看。</p>
        <label class="switch-control">
          <input type="checkbox" id="studyMaskSwitch" ${state.isMasked ? "checked" : ""} />
          <span class="switch-track"></span>
          <span>遮罩关键词自测</span>
        </label>
      </div>

      <div class="knowledge-list ${state.isMasked ? "is-masked" : ""}" id="studyList">
        ${cardsHtml}
      </div>

      <div class="study-footer">
        <button type="button" class="btn btn-primary" id="startQuizFromStudyBtn">我已熟悉考点，开始做题 →</button>
      </div>
    `;
  }

  function applyClozeText(root, masked) {
    root.querySelectorAll(".cloze").forEach((el) => {
      if (!el.dataset.word) {
        el.dataset.word = el.textContent;
      }
      if (masked && !el.classList.contains("is-revealed")) {
        el.textContent = "点此查看";
      } else {
        el.textContent = el.dataset.word;
      }
    });
  }

  function bindStudyEvents(container) {
    const listEl = container.querySelector("#studyList");
    applyClozeText(listEl, state.isMasked);

    listEl.addEventListener("click", (e) => {
      const target = e.target.closest(".cloze");
      if (!target || !state.isMasked) return;
      target.classList.toggle("is-revealed");
      target.textContent = target.classList.contains("is-revealed") ? target.dataset.word : "点此查看";
    });

    container.querySelector("#studyMaskSwitch").addEventListener("change", (e) => {
      state.isMasked = e.target.checked;
      saveState();
      listEl.classList.toggle("is-masked", state.isMasked);
      if (!state.isMasked) {
        listEl.querySelectorAll(".cloze").forEach((el) => el.classList.remove("is-revealed"));
      }
      applyClozeText(listEl, state.isMasked);
    });

    container.querySelector("#startQuizFromStudyBtn").addEventListener("click", () => {
      state.session.phase = "quiz";
      if (state.session.index === 0 && !state.session.submitted) {
        initCurrentQuestionInputs();
      }
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ==================== QUIZ PHASE ==================== */
  function renderQuizPhase(container, embedded) {
    const sess = state.session;
    const q = sess.questions[sess.index];
    const total = sess.questions.length;
    const pct = Math.round(((sess.index + (sess.submitted ? 1 : 0)) / total) * 100);
    const isMistakeMode = sess.mode === "mistakes";
    const inMistakes = Boolean(state.mistakes[q.id]);

    let headerHtml = "";
    if (!embedded) {
      headerHtml = `
        <div class="stage-bar">
          <button type="button" class="btn btn-secondary btn-sm" id="backToMistakesBtn">← 返回错题本</button>
          <span class="stage-step-label">错题专项重练</span>
          <span></span>
        </div>
      `;
    }

    let bodyHtml = "";
    if (q.type === "fill") {
      const blanksHtml = q.blanks
        .map((b, idx) => {
          const val = sess.blankValues[idx] || "";
          let cls = "";
          if (sess.submitted) {
            cls = checkBlankAnswer(val, b) ? "is-right" : "is-wrong";
          }
          return `
            <div class="blank-row">
              <label class="blank-label" for="blank_${idx}">${escapeHtml(b.label)}</label>
              <input
                type="text"
                class="blank-input ${cls}"
                id="blank_${idx}"
                data-blank-idx="${idx}"
                value="${escapeHtml(val)}"
                placeholder="请输入答案（支持纯字母如 H2SO4）"
                autocomplete="off"
                ${sess.submitted ? "disabled" : ""}
              />
            </div>
          `;
        })
        .join("");

      const symBarHtml = sess.submitted
        ? ""
        : `
          <div class="symbol-bar">
            <span class="symbol-hint">常用符号：</span>
            ${SYMBOLS.map((s) => `<button type="button" class="sym-btn" data-sym="${s}">${s}</button>`).join("")}
          </div>
        `;

      bodyHtml = `<div class="blank-group">${blanksHtml}</div>${symBarHtml}`;
    } else {
      const letters = ["A", "B", "C", "D"];
      const optionsHtml = q.options
        .map((opt, idx) => {
          let cls = "";
          if (!sess.submitted) {
            if (sess.selectedChoice === idx) cls = "is-selected";
          } else {
            if (idx === q.answerIndex) cls = "is-correct";
            else if (sess.selectedChoice === idx) cls = "is-wrong";
          }
          return `
            <button type="button" class="option-btn ${cls}" data-opt-idx="${idx}" ${sess.submitted ? "disabled" : ""}>
              <span class="option-key">${letters[idx]}</span>
              <span>${escapeHtml(opt)}</span>
            </button>
          `;
        })
        .join("");

      bodyHtml = `<div class="option-list">${optionsHtml}</div>`;
    }

    let feedbackHtml = "";
    if (sess.submitted) {
      feedbackHtml = `
        <div class="feedback-box ${sess.lastCorrect ? "is-correct" : "is-wrong"}">
          <div class="feedback-head">
            <span class="feedback-status">${sess.lastCorrect ? "回答正确" : "回答有误"}</span>
            <button type="button" class="btn btn-secondary btn-sm" id="toggleMistakeBtn">
              ${inMistakes ? "移出错题本" : "加入错题本"}
            </button>
          </div>
          <div class="feedback-answer">标准答案：${escapeHtml(q.displayAnswer)}</div>
          <div class="feedback-exp"><strong>详细解析：</strong>${escapeHtml(q.explanation)}</div>
        </div>
      `;
    }

    const canSubmit =
      q.type === "choice"
        ? sess.selectedChoice !== null
        : sess.blankValues.some((v) => String(v).trim().length > 0);

    const actionHtml = sess.submitted
      ? `<button type="button" class="btn btn-primary" id="nextQuestionBtn">${
          sess.index === total - 1 ? (isMistakeMode ? "完成重练 →" : "查看本关成绩 →") : "下一题 →"
        }</button>`
      : `<button type="button" class="btn btn-primary" id="submitAnswerBtn" ${canSubmit ? "" : "disabled"}>提交答案</button>`;

    container.innerHTML = `
      ${headerHtml}
      <div class="quiz-shell">
        <div class="quiz-progress-row">
          <span>第 ${sess.index + 1} / ${total} 题 · ${q.type === "fill" ? "填空题" : "选择题"}</span>
          <span>已答对 ${sess.correctCount} 题</span>
        </div>
        <div class="progress-track" style="margin-bottom: 1.25rem;">
          <div class="progress-fill" style="width: ${pct}%"></div>
        </div>

        <div class="quiz-card">
          <div class="q-meta">
            <span class="q-level ${q.level === "模拟考题" ? "is-exam" : ""}">${escapeHtml(q.level)}</span>
            <span>第 ${q.stageId} 关</span>
          </div>
          <h2 class="q-stem">${escapeHtml(q.stem)}</h2>
          ${bodyHtml}
          ${feedbackHtml}
          <div class="quiz-footer">
            <span style="font-size:0.875rem; color: var(--muted);">
              ${sess.submitted ? "核对完解析后继续下一题" : q.type === "fill" ? "填完后点击提交或按回车键" : "选择一项后提交"}
            </span>
            ${actionHtml}
          </div>
        </div>
      </div>
    `;

    if (!embedded) {
      const backBtn = container.querySelector("#backToMistakesBtn");
      if (backBtn) {
        backBtn.addEventListener("click", () => {
          state.view = "mistakes";
          state.session = null;
          render();
        });
      }
    }

    if (q.type === "fill" && !sess.submitted) {
      const inputs = Array.from(container.querySelectorAll(".blank-input"));
      if (inputs.length > 0) {
        activeBlankInput = inputs[0];
        inputs[0].focus();
      }
      inputs.forEach((inp) => {
        inp.addEventListener("focus", () => {
          activeBlankInput = inp;
        });
        inp.addEventListener("input", () => {
          const idx = Number(inp.dataset.blankIdx);
          sess.blankValues[idx] = inp.value;
          const submitBtn = container.querySelector("#submitAnswerBtn");
          if (submitBtn) {
            submitBtn.disabled = !sess.blankValues.some((v) => String(v).trim().length > 0);
          }
        });
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            const idx = Number(inp.dataset.blankIdx);
            if (idx < inputs.length - 1) {
              inputs[idx + 1].focus();
            } else if (sess.blankValues.some((v) => String(v).trim().length > 0)) {
              submitCurrentQuestion();
            }
          }
        });
      });

      container.querySelectorAll(".sym-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sym = btn.dataset.sym;
          const target = activeBlankInput || inputs[0];
          if (!target) return;
          const start = target.selectionStart ?? target.value.length;
          const end = target.selectionEnd ?? target.value.length;
          target.value = target.value.slice(0, start) + sym + target.value.slice(end);
          const idx = Number(target.dataset.blankIdx);
          sess.blankValues[idx] = target.value;
          target.focus();
          target.setSelectionRange(start + sym.length, start + sym.length);
          const submitBtn = container.querySelector("#submitAnswerBtn");
          if (submitBtn) {
            submitBtn.disabled = !sess.blankValues.some((v) => String(v).trim().length > 0);
          }
        });
      });
    }

    if (q.type === "choice" && !sess.submitted) {
      container.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          sess.selectedChoice = Number(btn.dataset.optIdx);
          container.querySelectorAll(".option-btn").forEach((b) => {
            b.classList.toggle("is-selected", Number(b.dataset.optIdx) === sess.selectedChoice);
          });
          const submitBtn = container.querySelector("#submitAnswerBtn");
          if (submitBtn) submitBtn.disabled = false;
        });
      });
    }

    const submitBtn = container.querySelector("#submitAnswerBtn");
    if (submitBtn) {
      submitBtn.addEventListener("click", submitCurrentQuestion);
    }

    const toggleMistakeBtn = container.querySelector("#toggleMistakeBtn");
    if (toggleMistakeBtn) {
      toggleMistakeBtn.addEventListener("click", () => {
        if (state.mistakes[q.id]) {
          delete state.mistakes[q.id];
        } else {
          state.mistakes[q.id] = {
            id: q.id,
            userAnswer: formatUserAnswer(q, sess),
            wrongCount: 1,
            updatedAt: Date.now()
          };
        }
        saveState();
        render();
      });
    }

    const nextBtn = container.querySelector("#nextQuestionBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (sess.index < sess.questions.length - 1) {
          sess.index++;
          initCurrentQuestionInputs();
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          finishSession();
        }
      });
    }
  }

  function formatUserAnswer(q, sess) {
    if (q.type === "fill") {
      return sess.blankValues.map((v) => (String(v).trim() ? v.trim() : "（未填）")).join("；");
    }
    const letters = ["A", "B", "C", "D"];
    return sess.selectedChoice !== null ? `${letters[sess.selectedChoice]}. ${q.options[sess.selectedChoice]}` : "未作答";
  }

  function submitCurrentQuestion() {
    const sess = state.session;
    if (!sess || sess.submitted) return;
    const q = sess.questions[sess.index];

    let isCorrect = false;
    if (q.type === "fill") {
      isCorrect = q.blanks.every((b, idx) => checkBlankAnswer(sess.blankValues[idx], b));
    } else {
      isCorrect = sess.selectedChoice === q.answerIndex;
    }

    sess.submitted = true;
    sess.lastCorrect = isCorrect;

    const prevStat = state.questionStats[q.id] || { attempts: 0, correct: 0 };
    state.questionStats[q.id] = {
      attempts: prevStat.attempts + 1,
      correct: prevStat.correct + (isCorrect ? 1 : 0)
    };

    if (isCorrect) {
      sess.correctCount++;
    } else {
      const prevMistake = state.mistakes[q.id];
      state.mistakes[q.id] = {
        id: q.id,
        userAnswer: formatUserAnswer(q, sess),
        wrongCount: (prevMistake ? prevMistake.wrongCount : 0) + 1,
        updatedAt: Date.now()
      };
    }

    saveState();
    render();
  }

  function finishSession() {
    const sess = state.session;
    sess.phase = "summary";

    if (sess.mode === "stage") {
      const total = sess.questions.length;
      const stars = calcStars(sess.correctCount, total);
      const prev = state.completedStages[sess.stageId] || { bestScore: 0, total, stars: 0 };
      const stage = getStageById(sess.stageId);
      const passed = sess.correctCount / total >= stage.passRate;

      if (passed) {
        state.completedStages[sess.stageId] = {
          bestScore: Math.max(prev.bestScore, sess.correctCount),
          total,
          stars: Math.max(prev.stars, stars)
        };
        if (sess.stageId >= state.currentStageId && sess.stageId < DATA.stages.length) {
          state.currentStageId = sess.stageId + 1;
        }
      }
      saveState();
    }

    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSummaryPhase(container, embedded) {
    const sess = state.session;
    const total = sess.questions.length;
    const pct = total ? Math.round((sess.correctCount / total) * 100) : 0;
    const stars = calcStars(sess.correctCount, total);

    const isMistakeMode = sess.mode === "mistakes";
    const passed = isMistakeMode ? pct >= 70 : sess.correctCount / total >= getStageById(sess.stageId).passRate;
    const nextStage = !isMistakeMode ? getStageById(sess.stageId + 1) : null;

    const heading = isMistakeMode ? "错题专项重练完成" : passed ? "恭喜通关本关" : "差一点就通关了";
    const sub = isMistakeMode
      ? `本次重练共 ${total} 题，答对 ${sess.correctCount} 题。可在错题本中将已掌握的题目移出。`
      : passed
      ? `正确率达到 ${pct}%${nextStage ? `，准备进入下一关「${nextStage.title}」` : "，你已打通全部关卡！"}`
      : `当前正确率为 ${pct}%，达到 70% 即可通关进入下一关，建议先巩固本关考点后再试一次。`;

    let headerHtml = "";
    if (!embedded) {
      headerHtml = `
        <div class="stage-bar">
          <button type="button" class="btn btn-secondary btn-sm" id="backFromSumBtn">← 返回错题本</button>
        </div>
      `;
    }

    container.innerHTML = `
      ${headerHtml}
      <div class="summary-card">
        <div class="summary-stars">${renderStars(stars)}</div>
        <h2 class="section-title">${heading}</h2>
        <div class="summary-score">${sess.correctCount} / ${total} 题（${pct}%）</div>
        <p class="summary-sub">${sub}</p>
        <div class="summary-actions">
          ${
            !isMistakeMode && passed && nextStage
              ? `<button type="button" class="btn btn-primary" id="goNextStageBtn">进入${nextStage.code}（先看考点）→</button>`
              : ""
          }
          <button type="button" class="btn ${!isMistakeMode && passed && nextStage ? "btn-secondary" : "btn-primary"}" id="retryStageBtn">再刷一遍本关</button>
          ${
            Object.keys(state.mistakes).length > 0
              ? `<button type="button" class="btn btn-secondary" id="goMistakesBtn">前往错题本复习</button>`
              : ""
          }
        </div>
      </div>
    `;

    const backFromSum = container.querySelector("#backFromSumBtn");
    if (backFromSum) {
      backFromSum.addEventListener("click", () => {
        state.view = "mistakes";
        state.session = null;
        render();
      });
    }

    const nextBtn = container.querySelector("#goNextStageBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => enterChallenge(sess.stageId + 1));
    }

    container.querySelector("#retryStageBtn").addEventListener("click", () => {
      if (isMistakeMode) {
        startMistakesQuiz(state.mistakeFilter);
      } else {
        enterChallenge(sess.stageId);
      }
    });

    const goMistakes = container.querySelector("#goMistakesBtn");
    if (goMistakes) {
      goMistakes.addEventListener("click", () => {
        state.view = "mistakes";
        state.session = null;
        render();
      });
    }
  }

  /* ==================== MISTAKES VIEW ==================== */
  function renderMistakesView(container) {
    const allMistakes = getFilteredMistakeQuestions("all");
    const filtered = getFilteredMistakeQuestions(state.mistakeFilter);

    let listHtml = "";
    if (allMistakes.length === 0) {
      listHtml = `
        <div class="empty-state">
          <h3>错题本目前是空的</h3>
          <p>做题时答错的题目会自动收录到这里，也可以在查看解析时手动把重点题加入错题本。</p>
          <div style="margin-top: 1.25rem;">
            <button type="button" class="btn btn-primary" id="emptyGoHomeBtn">去闯关做题</button>
          </div>
        </div>
      `;
    } else if (filtered.length === 0) {
      listHtml = `
        <div class="empty-state">
          <h3>这一关暂时没有错题</h3>
          <p>切换上方筛选查看其他关卡的错题，或者继续挑战新题目。</p>
        </div>
      `;
    } else {
      listHtml = `
        <div class="mistake-list">
          ${filtered
            .map((q) => {
              const rec = state.mistakes[q.id];
              const stage = getStageById(q.stageId);
              return `
                <article class="mistake-card">
                  <div class="mistake-meta">
                    <span>${stage.code} · ${escapeHtml(q.level)} · ${q.type === "fill" ? "填空题" : "选择题"}（累计错 ${
                rec.wrongCount
              } 次）</span>
                    <button type="button" class="btn btn-secondary btn-sm" data-remove-mistake="${q.id}">已掌握，移出</button>
                  </div>
                  <div class="mistake-stem">${escapeHtml(q.stem)}</div>
                  <div class="mistake-detail">
                    <div><strong style="color: var(--wrong);">上次作答：</strong>${escapeHtml(rec.userAnswer)}</div>
                    <div><strong style="color: var(--correct);">标准答案：</strong>${escapeHtml(q.displayAnswer)}</div>
                    <div><strong>详细解析：</strong>${escapeHtml(q.explanation)}</div>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      `;
    }

    container.innerHTML = `
      <section class="section-head">
        <div>
          <h1 class="section-title">错题本与专项复习</h1>
          <p class="section-desc">收录做错与手动收藏的题目，支持按关卡回顾解析，并一键开启错题重练。</p>
        </div>
        ${
          filtered.length > 0
            ? `<button type="button" class="btn btn-primary" id="startMistakeQuizBtn">重练当前 ${filtered.length} 道错题 →</button>`
            : ""
        }
      </section>

      ${
        allMistakes.length > 0
          ? `
        <div class="filter-row">
          <div class="segmented" role="tablist" aria-label="错题筛选">
            <button type="button" class="seg-btn ${state.mistakeFilter === "all" ? "is-active" : ""}" data-mfilter="all">全部 (${allMistakes.length})</button>
            ${DATA.stages
              .map((s) => {
                const cnt = allMistakes.filter((q) => q.stageId === s.id).length;
                return `<button type="button" class="seg-btn ${
                  String(state.mistakeFilter) === String(s.id) ? "is-active" : ""
                }" data-mfilter="${s.id}">${s.code} (${cnt})</button>`;
              })
              .join("")}
          </div>
          <button type="button" class="btn btn-ghost btn-sm" id="clearAllMistakesBtn">清空错题本</button>
        </div>
      `
          : ""
      }

      ${listHtml}
    `;

    const emptyGoBtn = container.querySelector("#emptyGoHomeBtn");
    if (emptyGoBtn) {
      emptyGoBtn.addEventListener("click", () => {
        state.view = "home";
        render();
      });
    }

    const startQuizBtn = container.querySelector("#startMistakeQuizBtn");
    if (startQuizBtn) {
      startQuizBtn.addEventListener("click", () => startMistakesQuiz(state.mistakeFilter));
    }

    const clearAllBtn = container.querySelector("#clearAllMistakesBtn");
    if (clearAllBtn) {
      clearAllBtn.addEventListener("click", () => {
        if (window.confirm("确定要清空所有错题记录吗？")) {
          state.mistakes = {};
          saveState();
          render();
        }
      });
    }

    container.querySelectorAll("[data-mfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mistakeFilter = btn.dataset.mfilter;
        saveState();
        render();
      });
    });

    container.querySelectorAll("[data-remove-mistake]").forEach((btn) => {
      btn.addEventListener("click", () => {
        delete state.mistakes[btn.dataset.removeMistake];
        saveState();
        render();
      });
    });
  }

  /* ==================== GLOBAL NAV EVENTS ==================== */
  document.getElementById("brandHomeBtn").addEventListener("click", () => {
    state.view = "home";
    state.session = null;
    render();
  });

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      state.session = null;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  render();
})();
