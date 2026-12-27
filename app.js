(function () {
  const DATA = window.ELECTROCHEM_DATA;
  const STORAGE_KEY = "electrochem_quest_v3";

  const SYMBOLS = ["⁺", "⁻", "₂", "₃", "₄", "ₓ", "⇌", "→", "φ", "η", "Δ", "~"];

  const defaultState = () => ({
    view: "home", // 'home' | 'quiz' | 'mistakes'
    mistakeFilter: "all", // 'all' | 'fill' | 'choice'
    savedIndex: 0,
    streak: 0,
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
        savedIndex: state.savedIndex,
        streak: state.streak,
        questionStats: state.questionStats,
        mistakes: state.mistakes
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getQuestionById(qId) {
    return DATA.questions.find((q) => q.id === qId);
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

  function getDoneCount() {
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

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function updateHeader() {
    const totalQ = DATA.questions.length;
    const done = getDoneCount();
    const mistakeCount = Object.keys(state.mistakes).length;

    setText("navDone", String(done));
    setText("navMastered", String(done));
    setText("navTotalQ", String(totalQ));
    setText("navAccuracy", getAccuracyText());

    const badge = document.getElementById("mistakeCountNav");
    if (badge) {
      badge.textContent = String(mistakeCount);
      badge.classList.toggle("is-zero", mistakeCount === 0);
    }

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const view = btn.dataset.view;
      const isActive =
        (view === "home" && (state.view === "home" || (state.view === "quiz" && state.session && state.session.mode === "main"))) ||
        (view === "mistakes" && (state.view === "mistakes" || (state.view === "quiz" && state.session && state.session.mode === "mistakes")));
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

  function startMainQuiz(startIdx) {
    const idx = typeof startIdx === "number" ? startIdx : Math.min(state.savedIndex || 0, DATA.questions.length - 1);
    state.view = "quiz";
    state.session = {
      mode: "main",
      questions: DATA.questions,
      index: idx,
      selectedChoice: null,
      blankValues: [],
      submitted: false,
      lastCorrect: false,
      correctCount: 0,
      finished: false
    };
    initCurrentQuestionInputs();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startMistakesQuiz(filterType) {
    const list = getFilteredMistakeQuestions(filterType);
    if (list.length === 0) return;
    state.view = "quiz";
    state.session = {
      mode: "mistakes",
      questions: list,
      index: 0,
      selectedChoice: null,
      blankValues: [],
      submitted: false,
      lastCorrect: false,
      correctCount: 0,
      finished: false
    };
    initCurrentQuestionInputs();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initCurrentQuestionInputs() {
    const sess = state.session;
    if (!sess || sess.finished) return;
    const q = sess.questions[sess.index];
    if (!q) return;
    sess.selectedChoice = null;
    sess.submitted = false;
    sess.lastCorrect = false;
    sess.blankValues = q.type === "fill" ? q.blanks.map(() => "") : [];
    activeBlankInput = null;
  }

  function getFilteredMistakeQuestions(filterType) {
    const ids = Object.keys(state.mistakes);
    const qs = ids.map(getQuestionById).filter(Boolean);
    if (!filterType || filterType === "all") return qs;
    return qs.filter((q) => q.type === filterType);
  }

  function render() {
    updateHeader();
    const main = document.getElementById("appMain");
    if (state.view === "home") {
      renderHomeView(main);
    } else if (state.view === "quiz") {
      renderQuizView(main);
    } else if (state.view === "mistakes") {
      renderMistakesView(main);
    }
  }

  /* ==================== HOME VIEW ==================== */
  function renderHomeView(container) {
    const totalQ = DATA.questions.length;
    const done = getDoneCount();
    const pct = totalQ ? Math.round((done / totalQ) * 100) : 0;
    const curPos = Math.min(state.savedIndex || 0, totalQ - 1);
    const hasProgress = state.savedIndex > 0 && state.savedIndex < totalQ;

    const ctaText = hasProgress ? `继续闯关（第 ${curPos + 1} / ${totalQ} 题）→` : "开始闯关 →";

    container.innerHTML = `
      <div class="entry-shell">
        <section class="entry-card">
          <h1 class="entry-title">电化学做题闯关</h1>
          <p class="entry-desc">共 ${totalQ} 题（填空 + 选择），由基础逐步进阶到模拟考题。</p>

          <div class="entry-progress">
            <div class="entry-progress-meta">
              <span>闯关进度</span>
              <span>已掌握 ${done} / ${totalQ} 题（${pct}%）</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${pct}%"></div>
            </div>
          </div>

          <div class="entry-cta-row">
            <button type="button" class="btn btn-primary entry-cta-main" id="startChallengeBtn">${ctaText}</button>
            ${
              hasProgress
                ? `<button type="button" class="btn btn-ghost btn-sm" id="restartChallengeBtn">从第 1 题重来</button>`
                : ""
            }
          </div>
        </section>
      </div>
    `;

    document.getElementById("startChallengeBtn").addEventListener("click", () => {
      startMainQuiz(hasProgress ? curPos : 0);
    });

    const restartBtn = document.getElementById("restartChallengeBtn");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        state.savedIndex = 0;
        saveState();
        startMainQuiz(0);
      });
    }
  }

  /* ==================== QUIZ VIEW ==================== */
  function renderQuizView(container) {
    const sess = state.session;
    if (!sess) {
      state.view = "home";
      render();
      return;
    }

    if (sess.finished) {
      renderSummaryView(container);
      return;
    }

    const q = sess.questions[sess.index];
    const total = sess.questions.length;
    const pct = Math.round(((sess.index + (sess.submitted ? 1 : 0)) / total) * 100);
    const isMistakeMode = sess.mode === "mistakes";
    const inMistakes = Boolean(state.mistakes[q.id]);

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
          sess.index === total - 1 ? "完成闯关 →" : "下一题 →"
        }</button>`
      : `<button type="button" class="btn btn-primary" id="submitAnswerBtn" ${canSubmit ? "" : "disabled"}>提交答案</button>`;

    container.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-top-bar">
          <button type="button" class="btn btn-secondary btn-sm" id="quizBackBtn">← ${isMistakeMode ? "返回错题本" : "返回首页"}</button>
          <span class="streak-text">${state.streak > 1 ? `连对 ${state.streak} 题` : ""}</span>
        </div>

        <div class="quiz-progress-row">
          <span>${isMistakeMode ? "错题重练" : "闯关进度"} · 第 ${sess.index + 1} / ${total} 题</span>
          <span>本次答对 ${sess.correctCount} 题</span>
        </div>
        <div class="progress-track" style="margin-bottom: 1.25rem;">
          <div class="progress-fill" style="width: ${pct}%"></div>
        </div>

        <div class="quiz-card">
          <div class="q-meta">
            <span class="q-level ${q.level === "模拟考题" ? "is-exam" : ""}">${escapeHtml(q.level)}</span>
            <span>${q.type === "fill" ? "填空题" : "选择题"}</span>
          </div>
          <h2 class="q-stem">${escapeHtml(q.stem)}</h2>
          ${bodyHtml}
          ${feedbackHtml}
          <div class="quiz-footer">
            ${actionHtml}
          </div>
        </div>
      </div>
    `;

    container.querySelector("#quizBackBtn").addEventListener("click", () => {
      state.view = isMistakeMode ? "mistakes" : "home";
      state.session = null;
      render();
    });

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
          if (sess.mode === "main") {
            state.savedIndex = sess.index;
            saveState();
          }
          initCurrentQuestionInputs();
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          sess.finished = true;
          if (sess.mode === "main") {
            state.savedIndex = 0;
            saveState();
          }
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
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
      state.streak++;
    } else {
      state.streak = 0;
      const prevMistake = state.mistakes[q.id];
      state.mistakes[q.id] = {
        id: q.id,
        userAnswer: formatUserAnswer(q, sess),
        wrongCount: (prevMistake ? prevMistake.wrongCount : 0) + 1,
        updatedAt: Date.now()
      };
    }

    if (sess.mode === "main") {
      state.savedIndex = Math.min(sess.index + 1, DATA.questions.length - 1);
    }

    saveState();
    render();
  }

  function renderSummaryView(container) {
    const sess = state.session;
    const total = sess.questions.length;
    const pct = total ? Math.round((sess.correctCount / total) * 100) : 0;
    const isMistakeMode = sess.mode === "mistakes";

    container.innerHTML = `
      <div class="summary-card">
        <h2 class="summary-title">${isMistakeMode ? "错题重练完成" : "全部 50 题闯关完成"}</h2>
        <div class="summary-score">${sess.correctCount} / ${total}（${pct}%）</div>
        <p class="summary-sub">
          ${Object.keys(state.mistakes).length > 0 ? `当前错题本中有 ${Object.keys(state.mistakes).length} 题可复习。` : "错题本已清空！"}
        </p>
        <div class="summary-actions">
          ${
            Object.keys(state.mistakes).length > 0
              ? `<button type="button" class="btn btn-primary" id="sumMistakesBtn">前往错题本复习</button>`
              : ""
          }
          <button type="button" class="btn ${Object.keys(state.mistakes).length > 0 ? "btn-secondary" : "btn-primary"}" id="sumRetryBtn">再刷一遍</button>
          <button type="button" class="btn btn-ghost" id="sumHomeBtn">返回首页</button>
        </div>
      </div>
    `;

    const mistakesBtn = container.querySelector("#sumMistakesBtn");
    if (mistakesBtn) {
      mistakesBtn.addEventListener("click", () => {
        state.view = "mistakes";
        state.session = null;
        render();
      });
    }

    container.querySelector("#sumRetryBtn").addEventListener("click", () => {
      if (isMistakeMode) {
        startMistakesQuiz(state.mistakeFilter);
      } else {
        startMainQuiz(0);
      }
    });

    container.querySelector("#sumHomeBtn").addEventListener("click", () => {
      state.view = "home";
      state.session = null;
      render();
    });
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
          <p>做错的题目会自动收录到这里。</p>
          <div style="margin-top: 1.25rem;">
            <button type="button" class="btn btn-primary" id="emptyGoQuizBtn">去闯关</button>
          </div>
        </div>
      `;
    } else if (filtered.length === 0) {
      listHtml = `
        <div class="empty-state">
          <h3>该题型暂时没有错题</h3>
        </div>
      `;
    } else {
      listHtml = `
        <div class="mistake-list">
          ${filtered
            .map((q) => {
              const rec = state.mistakes[q.id];
              return `
                <article class="mistake-card">
                  <div class="mistake-meta">
                    <span>${escapeHtml(q.level)} · ${q.type === "fill" ? "填空题" : "选择题"}（错 ${rec.wrongCount} 次）</span>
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
        <h1 class="section-title">错题本</h1>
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
            <button type="button" class="seg-btn ${state.mistakeFilter === "fill" ? "is-active" : ""}" data-mfilter="fill">填空题 (${
              allMistakes.filter((q) => q.type === "fill").length
            })</button>
            <button type="button" class="seg-btn ${state.mistakeFilter === "choice" ? "is-active" : ""}" data-mfilter="choice">选择题 (${
              allMistakes.filter((q) => q.type === "choice").length
            })</button>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" id="clearAllMistakesBtn">清空错题本</button>
        </div>
      `
          : ""
      }

      ${listHtml}
    `;

    const emptyGoBtn = container.querySelector("#emptyGoQuizBtn");
    if (emptyGoBtn) {
      emptyGoBtn.addEventListener("click", () => startMainQuiz());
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
      const v = btn.dataset.view;
      state.view = v === "map" ? "home" : v;
      state.session = null;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  render();
})();
