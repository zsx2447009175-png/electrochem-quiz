window.ELECTROCHEM_DATA = {
  stages: [
    {
      id: 1,
      code: "第一关",
      title: "电极体系与双电层界面",
      subtitle: "基础夯实 · 先掌握三电极分工、双电层结构与零电荷电势规律",
      passRate: 0.7,
      studyCards: [
        {
          title: "1. 电极定义、三电极体系与隔膜",
          points: [
            "<strong>电极</strong>：与电解质相接触的<span class='cloze'>电子导体</span>或<span class='cloze'>半导体</span>。",
            "<strong>三电极体系分工</strong>：<span class='cloze'>工作电极</span>是电化学反应发生的主要场所及研究对象；<span class='cloze'>辅助电极（对电极）</span>与工作电极组成电流回路；<span class='cloze'>参比电极</span>提供恒定且已知的电极电位，用来测定研究电极的电极电势。",
            "<strong>电化学隔膜分类</strong>：一般分为<span class='cloze'>多孔膜</span>和<span class='cloze'>离子交换膜</span>。",
            "<strong>水溶液常见参比电极</strong>：<span class='cloze'>饱和甘汞电极（SCE）</span>、<span class='cloze'>Ag/AgCl 电极</span>、<span class='cloze'>标准氢电极（SHE）</span>。",
            "<strong>pH 玻璃电极</strong>：属于<span class='cloze'>离子选择性电极</span>，也叫<span class='cloze'>膜电极</span>（注意区分：它不是参比电极）。",
            "<strong>电解质溶液</strong>：作为电极间电荷传递的媒介，由<span class='cloze'>溶剂</span>、<span class='cloze'>高浓度电解质盐</span>和<span class='cloze'>电活性物种</span>组成。"
          ],
          diagram: `
            <div class="diagram-box">
              <svg viewBox="0 0 640 250" width="600" role="img" aria-label="三电极体系结构示意图">
                <!-- Current loop with clear path -->
                <text x="320" y="16" text-anchor="middle" fill="#52647a" font-size="12" font-weight="600">组成电流回路</text>
                <path d="M196 58 V26 H444 V58" fill="none" stroke="#112236" stroke-width="1.8" stroke-dasharray="5 3"/>
                <!-- Solution vessel -->
                <rect x="105" y="84" width="430" height="148" rx="12" fill="#e6f4f2" stroke="#0f766e" stroke-width="2"/>
                <text x="320" y="220" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">电解质溶液（溶剂 + 高浓度电解质盐 + 电活性物种）</text>
                <!-- Electrode labels cleanly placed away from loop lines -->
                <text x="174" y="72" text-anchor="end" fill="#112236" font-size="13" font-weight="700">工作电极 WE</text>
                <text x="320" y="50" text-anchor="middle" fill="#b45309" font-size="13" font-weight="700">参比电极 RE</text>
                <text x="466" y="72" text-anchor="start" fill="#33485e" font-size="13" font-weight="700">对电极 CE</text>
                <!-- Electrodes -->
                <rect x="182" y="58" width="28" height="110" rx="4" fill="#112236"/>
                <rect x="308" y="58" width="24" height="104" rx="4" fill="#d97706"/>
                <rect x="430" y="58" width="28" height="110" rx="4" fill="#33485e"/>
                <!-- Potential measurement curve -->
                <path d="M196 172 Q258 184 320 166" fill="none" stroke="#d97706" stroke-width="1.8"/>
                <text x="258" y="198" text-anchor="middle" fill="#b45309" font-size="11" font-weight="600">测电势基准</text>
              </svg>
              <div class="diagram-caption">图 1-1 三电极体系：WE 与 CE 走电流构成回路，RE 提供恒定基准电位以测 WE 电势</div>
            </div>
          `
        },
        {
          title: "2. 电极/溶液界面、双电层模型与零电荷电势",
          points: [
            "<strong>双电层</strong>：电极与溶液界面带有的电荷符号相反，带电物种定向排列在界面两侧，性质类似一个<span class='cloze'>电容器</span>，电容 <span class='cloze'>C = q/E</span>。",
            "<strong>三种双电层模型</strong>：Helmholtz 为<span class='cloze'>紧密层模型</span>；Gouy-Chapman 为<span class='cloze'>扩散双电层模型</span>；Stern 为<span class='cloze'>紧密层 + 扩散层</span>。",
            "<strong>特性吸附</strong>：溶液物种由于与电极表面的短程相互作用而发生<span class='cloze'>物理吸附或化学吸附</span>。",
            "<strong>电毛细曲线与零电荷电势</strong>：界面张力 γ 与电极电势 φ 的依赖关系称为<span class='cloze'>电毛细曲线</span>；表面电荷密度 <span class='cloze'>q = 0</span>（对应曲线极大值 dγ/dφ = 0，表明电极表面不带电）的电极电势称为<span class='cloze'>零电荷电势（φz）</span>。",
            "<strong>零电荷电势测定方法</strong>：<span class='cloze'>电毛细曲线法</span>、<span class='cloze'>微分电容曲线法（稀溶液）</span>。",
            "<strong>阴离子吸附规律</strong>：阴离子吸附引起 φz <span class='cloze'>负移</span>，表面活性越强，φz 负移程度越<span class='cloze'>大</span>。"
          ]
        }
      ]
    },
    {
      id: 2,
      code: "第二关",
      title: "热力学、动力学与测试方法",
      subtitle: "进阶理解 · 掌握核心公式计算、极化区分、反应机理与 CV 判据",
      passRate: 0.7,
      studyCards: [
        {
          title: "1. 电化学热力学与可逆电池",
          points: [
            "<strong>吉布斯自由能变与电动势</strong>：电极反应 <span class='cloze'>ΔrGm = -zFE</span>；可逆电池 <span class='cloze'>ΔrGm = -nFE</span>（或 -zEF）。",
            "<strong>Nernst 方程用途</strong>：用于计算<span class='cloze'>平衡电极电势</span>和<span class='cloze'>电池电动势</span>。",
            "<strong>标准氢电极（SHE）</strong>：电位规定为 <span class='cloze'>0.00 V</span>；正极还原反应 2H⁺ + 2e⁻ ⇌ H₂，负极氧化反应 H₂ → 2H⁺ + 2e⁻。",
            "<strong>氧化性强弱判断</strong>：标准电极电位越正，氧化态物质的<span class='cloze'>氧化性越强</span>。",
            "<strong>可逆电池条件</strong>：充放电时正向、逆向的电极反应和电极过程均<span class='cloze'>可逆</span>。"
          ]
        },
        {
          title: "2. 法拉第/非法拉第过程、极化与物质传递",
          points: [
            "<strong>非法拉第过程</strong>：在一定电势范围内施加电位时，电极/溶液界面不发生电荷传递反应，仅界面结构发生变化的过程，如<span class='cloze'>吸附和脱附</span>。",
            "<strong>交换电流 i₀</strong>：描述<span class='cloze'>平衡电位</span>下电极反应能力大小的物理量。平衡电压下正逆向电流相等且净电流为 0，此时 <span class='cloze'>i₀ = if = ib</span>。",
            "<strong>极化定义与本质</strong>：法拉第电流通过电极时，电极电势对平衡值发生偏离称为<span class='cloze'>极化</span>；本质是<span class='cloze'>克服电极过程阻力、额外付出能量</span>。",
            "<strong>塔菲尔公式</strong>：超电势足够大时，B-V 方程可简化为<span class='cloze'>塔菲尔公式</span>：<span class='cloze'>η = a + b lg i</span>。",
            "<strong>两种极化对比</strong>：速率完全由电子转移步骤控制时称为<span class='cloze'>电化学极化</span>；电极表面与溶液本体浓度差别引起的极化叫<span class='cloze'>浓差极化</span>。",
            "<strong>物质传递三种机制</strong>：<span class='cloze'>扩散</span>（浓度梯度下由 C高 → C低，适用于带电或不带电物种）、<span class='cloze'>电迁移</span>、<span class='cloze'>对流</span>。"
          ]
        },
        {
          title: "3. 电极反应种类、机理与研究方法",
          points: [
            "<strong>七类电极反应</strong>：① 简单电子迁移（Pt 上 Fe³⁺ → Fe²⁺）；② 金属沉积（Cu²⁺ → Cu）；③ 表面膜转换（PbO₂ → PbSO₄，涉及氧化物、氢氧化物、硫酸盐）；④ 伴随化学反应的电子迁移（碱介质中丙烯腈的还原）；⑤ 多孔气体扩散电极中的气体还原/氧化；⑥ 气体析出反应（电解液中非金属离子）；⑦ 腐蚀反应（金属/非金属在介质中溶解）。",
            "<strong>四大反应机理</strong>：C 代表化学步骤，E 代表电子转移（e⁻）。常见有 <span class='cloze'>CE</span>、<span class='cloze'>EC</span>、<span class='cloze'>催化</span>（循环再生）、<span class='cloze'>ECE</span>。",
            "<strong>五大电化学研究方法</strong>：<span class='cloze'>循环伏安法</span>、<span class='cloze'>旋转圆盘电极法</span>、<span class='cloze'>恒电流计时法</span>、<span class='cloze'>恒电位阶跃法</span>、<span class='cloze'>光谱电化学方法</span>。",
            "<strong>循环伏安可逆性判据</strong>：峰电位差 Δφp 用于<span class='cloze'>判断电极反应可逆性</span>，对于可逆单电子体系约为 <span class='cloze'>59 mV</span>。"
          ],
          diagram: `
            <div class="diagram-box">
              <svg viewBox="0 0 640 120" width="600" role="img" aria-label="CE、EC、催化与ECE反应机理示意图">
                <!-- CE -->
                <rect x="16" y="16" width="136" height="86" rx="10" fill="#ffffff" stroke="#dce4ee"/>
                <text x="84" y="42" text-anchor="middle" fill="#0f766e" font-size="14" font-weight="700">CE 机理</text>
                <text x="84" y="66" text-anchor="middle" fill="#112236" font-size="12">化学(C) → 电子(E)</text>
                <text x="84" y="86" text-anchor="middle" fill="#5a6d82" font-size="11">先前置转化再放电</text>
                <!-- EC -->
                <rect x="172" y="16" width="136" height="86" rx="10" fill="#ffffff" stroke="#dce4ee"/>
                <text x="240" y="42" text-anchor="middle" fill="#0f766e" font-size="14" font-weight="700">EC 机理</text>
                <text x="240" y="66" text-anchor="middle" fill="#112236" font-size="12">电子(E) → 化学(C)</text>
                <text x="240" y="86" text-anchor="middle" fill="#5a6d82" font-size="11">先电子转移再反应</text>
                <!-- Catalytic -->
                <rect x="328" y="16" width="136" height="86" rx="10" fill="#ffffff" stroke="#dce4ee"/>
                <text x="396" y="42" text-anchor="middle" fill="#d97706" font-size="14" font-weight="700">催化机理</text>
                <text x="396" y="66" text-anchor="middle" fill="#112236" font-size="12">O + e⁻ → R (循环再生)</text>
                <text x="396" y="86" text-anchor="middle" fill="#5a6d82" font-size="11">R 与底物作用变回 O</text>
                <!-- ECE -->
                <rect x="484" y="16" width="140" height="86" rx="10" fill="#ffffff" stroke="#dce4ee"/>
                <text x="554" y="42" text-anchor="middle" fill="#0f766e" font-size="14" font-weight="700">ECE 机理</text>
                <text x="554" y="66" text-anchor="middle" fill="#112236" font-size="12">E → C → E</text>
                <text x="554" y="86" text-anchor="middle" fill="#5a6d82" font-size="11">电化学-化学-电化学</text>
              </svg>
              <div class="diagram-caption">图 2-1 常见耦合电极反应机理对比（C：化学步骤，E：电子转移步骤）</div>
            </div>
          `
        }
      ]
    },
    {
      id: 3,
      code: "第三关",
      title: "电催化与化学电源体系",
      subtitle: "综合应用 · 掌握火山型曲线、电池容量/倍率计算及主流电池体系",
      passRate: 0.7,
      studyCards: [
        {
          title: "1. 电催化原理与火山型曲线",
          points: [
            "<strong>氧化还原电催化（媒介体电催化）</strong>：催化剂本身发生氧化还原反应，成为底物电荷传递媒介体的过程。",
            "<strong>评价电催化剂活性常用方法</strong>：<span class='cloze'>循环伏安法</span>。决速步遵循：活化能 ↑，反应速率 v ↓。",
            "<strong>性能因素 vs 活性因子</strong>：电催化性能因素包括导电性、高催化活性、电化学稳定性；影响电催化活性的因子包括催化剂的结构与组成、氧化还原电势、载量、表面微观结构和形貌及溶液中的化学环境。",
            "<strong>火山型曲线</strong>：金属的析氢过电位与 M-H 吸附能有关，<span class='cloze'>中等值</span>时析氢反应速率最快。",
            "<strong>氧的阴极还原途径</strong>：<span class='cloze'>四电子途径</span>和<span class='cloze'>二电子途径</span>。"
          ],
          diagram: `
            <div class="diagram-box">
              <svg viewBox="0 0 560 180" width="540" role="img" aria-label="析氢反应火山型曲线示意图">
                <line x1="60" y1="145" x2="510" y2="145" stroke="#33485e" stroke-width="2"/>
                <line x1="60" y1="145" x2="60" y2="20" stroke="#33485e" stroke-width="2"/>
                <path d="M100 134 L285 40 L470 134" fill="none" stroke="#0f766e" stroke-width="3" stroke-linejoin="round"/>
                <circle cx="285" cy="40" r="6" fill="#d97706"/>
                <text x="285" y="24" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700">M-H 吸附能适中 → 析氢速率最快</text>
                <text x="148" y="68" text-anchor="middle" fill="#52647a" font-size="11">吸附太弱</text>
                <text x="148" y="83" text-anchor="middle" fill="#52647a" font-size="11">（难成中间体）</text>
                <text x="422" y="68" text-anchor="middle" fill="#52647a" font-size="11">吸附太强</text>
                <text x="422" y="83" text-anchor="middle" fill="#52647a" font-size="11">（难脱附）</text>
                <text x="285" y="166" text-anchor="middle" fill="#112236" font-size="12" font-weight="700">M-H 吸附能</text>
                <text x="24" y="84" text-anchor="middle" fill="#112236" font-size="12" font-weight="700" transform="rotate(-90 24 84)">析氢反应速率</text>
              </svg>
              <div class="diagram-caption">图 3-1 火山型曲线：中等 M-H 吸附能时兼顾吸附与脱附，析氢速率达到峰值</div>
            </div>
          `
        },
        {
          title: "2. 电池核心性能指标与计算",
          points: [
            "<strong>电池基本组成</strong>：正负极、电解液、隔膜；电化学反应速率大小通过<span class='cloze'>电流</span>来衡量；电池对外电路供给能量的过程称为<span class='cloze'>放电</span>。",
            "<strong>三类电压对比</strong>：电池电动势 E 又称<span class='cloze'>理论电压</span>（无外电流时正负极电势差，ΔrGm = -zEF）；无负荷时电压称<span class='cloze'>开路电压</span>（多数情况等于电动势）；工作电压主要受<span class='cloze'>内阻</span>（及极化）影响。",
            "<strong>容量与理论容量</strong>：容量 C 的单位为<span class='cloze'>库仑（C）</span>或<span class='cloze'>安时（Ah）</span>；由法拉第定律计算理论容量 <span class='cloze'>C = mzF/M</span>（其中法拉第常数 F ≈ 26.8 Ah/mol）。",
            "<strong>放电倍率与比能量</strong>：放电倍率 = 放电电流 ÷ 额定容量（单位为 h⁻¹）；单位质量或单位体积输出能量称为<span class='cloze'>比能量</span>（W·h·kg⁻¹ / L⁻¹）。",
            "<strong>自放电与一次电池</strong>：内部自发过程引起的容量损失叫<span class='cloze'>自放电</span>；放电后不能用充电复原的电池称为<span class='cloze'>一次电池（原电池）</span>。"
          ]
        },
        {
          title: "3. 常见化学电源体系总览",
          points: [
            "<strong>铅酸蓄电池重点</strong>：额定电压 <span class='cloze'>2 V</span>；放电时正负极活性物质均转化为难溶的 <span class='cloze'>PbSO₄</span>，充电恢复（<span class='cloze'>双极硫化理论</span>）；密封的关键是<span class='cloze'>氧气复合原理</span>。",
            "<strong>碱锰/锌锰、锌空、镍系、锂电与特种电池</strong>重点对比如下表："
          ],
          table: `
            <div class="k-table-wrap">
              <table class="k-table">
                <thead>
                  <tr>
                    <th>电池类型</th>
                    <th>负极</th>
                    <th>正极</th>
                    <th>电解液 / 集电器</th>
                    <th>核心特征</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td data-label="电池类型">锰锌电池</td>
                    <td data-label="负极">Zn</td>
                    <td data-label="正极">MnO₂</td>
                    <td data-label="电解液/集电器">NH₄Cl + ZnCl₂；集电器 Zn 与石墨</td>
                    <td data-label="核心特征">传统干电池体系</td>
                  </tr>
                  <tr>
                    <td data-label="电池类型">锌空气电池</td>
                    <td data-label="负极">Zn</td>
                    <td data-label="正极">O₂</td>
                    <td data-label="电解液/集电器">KOH；集电器 Zn 与碳</td>
                    <td data-label="核心特征">活性物质为空气中的 O₂</td>
                  </tr>
                  <tr>
                    <td data-label="电池类型">铅酸蓄电池</td>
                    <td data-label="负极">Pb</td>
                    <td data-label="正极">PbO₂</td>
                    <td data-label="电解液/集电器">H₂SO₄ 水溶液；海绵状铅集电器</td>
                    <td data-label="核心特征">2 V、双极硫化理论、氧气复合原理</td>
                  </tr>
                  <tr>
                    <td data-label="电池类型">碱性 Cd/Ni 电池</td>
                    <td data-label="负极">Cd</td>
                    <td data-label="正极">NiOOH</td>
                    <td data-label="电解液/集电器">碱性介质</td>
                    <td data-label="核心特征">加入石墨粉以增加导电性</td>
                  </tr>
                  <tr>
                    <td data-label="电池类型">氢镍电池</td>
                    <td data-label="负极">LaNiHₓ / MHₓ</td>
                    <td data-label="正极">Ni 电极</td>
                    <td data-label="电解液/集电器">碱性介质</td>
                    <td data-label="核心特征">混合稀土贮氢合金或钛镍合金负极</td>
                  </tr>
                  <tr>
                    <td data-label="电池类型">锂离子电池</td>
                    <td data-label="负极">天然石墨等碳材料</td>
                    <td data-label="正极">嵌锂正极</td>
                    <td data-label="电解液/集电器">锂盐电解液</td>
                    <td data-label="核心特征">碳材料负极</td>
                  </tr>
                  <tr>
                    <td data-label="电池类型">心脏起搏器电池</td>
                    <td data-label="负极">视具体型号而定</td>
                    <td data-label="正极">视具体型号而定</td>
                    <td data-label="电解液/集电器">高可靠性体系</td>
                    <td data-label="核心特征">最强调高可靠性</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },
    {
      id: 4,
      code: "第四关",
      title: "表面处理与全章模拟实战",
      subtitle: "终极挑战 · 攻克电沉积、化学镀、阳极钝化及跨章节综合模拟考题",
      passRate: 0.7,
      studyCards: [
        {
          title: "1. 金属电沉积、合金共沉积与化学镀",
          points: [
            "<strong>简单金属离子还原四步骤</strong>：<span class='cloze'>液相传质</span> → <span class='cloze'>前置转化</span> → <span class='cloze'>电荷传递</span> → <span class='cloze'>电结晶</span>。",
            "<strong>合金共沉积条件</strong>：两金属具有相近的<span class='cloze'>析出电势</span>。",
            "<strong>化学镀（无电镀 / 自催化镀）</strong>：无需外接电源，利用还原剂使溶液中的金属离子在基体表面自发还原析出金属的过程。",
            "<strong>化学镀镍还原剂</strong>：常用<span class='cloze'>次磷酸钠（NaH₂PO₂）</span>。",
            "<strong>镀铬工艺参数</strong>：主盐为 <span class='cloze'>CrO₃（铬酐，含铬酸+重铬酸）</span>，硫酸与铬酐的质量比为 <span class='cloze'>0.5 ~ 0.7 : 100</span>。"
          ]
        },
        {
          title: "2. 金属阳极氧化与钝化曲线",
          points: [
            "<strong>金属阳极氧化</strong>：通过电化学氧化使金属表面生成一层<span class='cloze'>氧化物膜</span>的过程。",
            "<strong>铁在硫酸溶液中的阳极氧化曲线</strong>：随电势正移依次经过<span class='cloze'>活化区</span> →（过渡区）→ <span class='cloze'>稳定钝化区</span> → <span class='cloze'>过钝化区</span>。",
            "<strong>综合应用提示</strong>：在稳定钝化区内，表面生成致密氧化物膜从而抑制金属进一步溶解；当反应受液相传质控制时，主要产生浓差极化。"
          ],
          diagram: `
            <div class="diagram-box">
              <svg viewBox="0 0 580 185" width="560" role="img" aria-label="铁在硫酸溶液中的阳极氧化曲线示意图">
                <line x1="65" y1="150" x2="535" y2="150" stroke="#33485e" stroke-width="2"/>
                <line x1="65" y1="150" x2="65" y2="20" stroke="#33485e" stroke-width="2"/>
                <path d="M85 142 C125 136, 155 82, 185 45 L215 126 L365 126 C400 124, 435 76, 475 34" fill="none" stroke="#0f766e" stroke-width="3"/>
                <line x1="185" y1="25" x2="185" y2="150" stroke="#c2d0e0" stroke-dasharray="4 3"/>
                <line x1="365" y1="25" x2="365" y2="150" stroke="#c2d0e0" stroke-dasharray="4 3"/>
                <text x="130" y="168" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">活化区</text>
                <text x="275" y="168" text-anchor="middle" fill="#d97706" font-size="12" font-weight="700">稳定钝化区（成氧化物膜）</text>
                <text x="440" y="168" text-anchor="middle" fill="#e11d48" font-size="12" font-weight="700">过钝化区</text>
                <text x="530" y="142" text-anchor="end" fill="#52647a" font-size="11">电势 φ</text>
                <text x="28" y="86" text-anchor="middle" fill="#112236" font-size="12" font-weight="700" transform="rotate(-90 28 86)">阳极电流密度</text>
              </svg>
              <div class="diagram-caption">图 4-1 铁在硫酸溶液中的阳极氧化（钝化）曲线分区</div>
            </div>
          `
        }
      ]
    }
  ],

  questions: [
    // ================= STAGE 1 (12题) =================
    {
      id: "s1_q1",
      stageId: 1,
      type: "fill",
      level: "基础巩固",
      stem: "电极是与电解质相接触的________或________。",
      blanks: [
        { label: "空 1", answer: "电子导体", accept: ["电子导体"] },
        { label: "空 2", answer: "半导体", accept: ["半导体"] }
      ],
      displayAnswer: "电子导体；半导体",
      explanation: "电极的本质是提供电子传导通道并与电解质接触的相，因此必须是电子导体（如金属、石墨）或半导体。"
    },
    {
      id: "s1_q2",
      stageId: 1,
      type: "fill",
      level: "基础巩固",
      stem: "三电极体系中，发生主要电化学反应且作为研究对象的是________；与其组成电流回路的是________；提供恒定已知电位的是________。",
      blanks: [
        { label: "空 1（反应主要场所）", answer: "工作电极", accept: ["工作电极", "研究电极", "WE"] },
        { label: "空 2（组成回路）", answer: "对电极", accept: ["对电极", "辅助电极", "CE"] },
        { label: "空 3（恒定基准电位）", answer: "参比电极", accept: ["参比电极", "RE"] }
      ],
      displayAnswer: "工作电极；对电极（辅助电极）；参比电极",
      explanation: "三电极各司其职：工作电极承担目标反应；对电极与工作电极共同承载电流形成闭合回路；参比电极几乎不走电流，专门提供恒定已知的电势基准。"
    },
    {
      id: "s1_q3",
      stageId: 1,
      type: "fill",
      level: "基础巩固",
      stem: "测量溶液 pH 用到的玻璃电极属于________，也叫________。",
      blanks: [
        { label: "空 1", answer: "离子选择性电极", accept: ["离子选择性电极"] },
        { label: "空 2", answer: "膜电极", accept: ["膜电极"] }
      ],
      displayAnswer: "离子选择性电极；膜电极",
      explanation: "玻璃电极利用玻璃膜对氢离子（H⁺）的选择性响应来测定 pH，因此归类为离子选择性电极（膜电极），区别于饱和甘汞电极等参比电极。"
    },
    {
      id: "s1_q4",
      stageId: 1,
      type: "fill",
      level: "基础巩固",
      stem: "表面电荷密度 q = 0 的电极电势称为________；测定该电势的两种常用方法是________和________（稀溶液）。",
      blanks: [
        { label: "空 1（电势名称）", answer: "零电荷电势", accept: ["零电荷电势", "零电荷电位"] },
        { label: "空 2（方法一）", answer: "电毛细曲线法", accept: ["电毛细曲线法", "电毛细曲线"] },
        { label: "空 3（方法二）", answer: "微分电容曲线法", accept: ["微分电容曲线法", "微分电容曲线"] }
      ],
      displayAnswer: "零电荷电势；电毛细曲线法；微分电容曲线法",
      explanation: "当电极表面剩余电荷密度 q = 0 时电极表面不带电，此时电势为零电荷电势 φz，常用电毛细曲线极大值法或稀溶液微分电容曲线极小值法测定。"
    },
    {
      id: "s1_q5",
      stageId: 1,
      type: "fill",
      level: "基础巩固",
      stem: "阴离子发生特性吸附会引起零电荷电势 φz ________，且表面活性越强，φz 移动程度越________。",
      blanks: [
        { label: "空 1（移动方向）", answer: "负移", accept: ["负移", "向负方向移动", "负向移动"] },
        { label: "空 2（移动程度）", answer: "大", accept: ["大", "明显"] }
      ],
      displayAnswer: "负移；大",
      explanation: "阴离子带负电荷吸附在电极表面，使电极必须处于更负的电势下才能保持净表面电荷为零，因此 φz 负移；表面活性越强吸附越显著，负移越大。"
    },
    {
      id: "s1_q6",
      stageId: 1,
      type: "fill",
      level: "基础巩固",
      stem: "电极/溶液界面的性质类似一个________，其电容计算公式为 C = ________。",
      blanks: [
        { label: "空 1（元件类比）", answer: "电容器", accept: ["电容器", "电容"] },
        { label: "空 2（公式右侧）", answer: "q/E", accept: ["q/E", "Q/E", "q÷E"] }
      ],
      displayAnswer: "电容器；q/E",
      explanation: "双电层两侧带有等量异号电荷，相当于一个平板电容器，电容量 C 等于界面电荷量 q 与电势差 E 的比值（C = q/E）。"
    },
    {
      id: "s1_q7",
      stageId: 1,
      type: "choice",
      level: "进阶理解",
      stem: "关于双电层的三种经典模型，下列对它们结构演进的理解正确的是？",
      options: [
        "Helmholtz 模型只考虑了扩散双电层",
        "Gouy-Chapman 模型认为离子全部紧贴在电极表面形成紧密层",
        "Stern 模型将 Helmholtz 的紧密层与 Gouy-Chapman 的扩散层结合起来",
        "Stern 模型认为电极与溶液界面永远不带电"
      ],
      answerIndex: 2,
      displayAnswer: "C",
      explanation: "三种模型分工明确：Helmholtz 是紧密层模型；Gouy-Chapman 是扩散双电层模型；Stern 模型吸收了两者优点，提出“紧密层 + 扩散层”结构。"
    },
    {
      id: "s1_q8",
      stageId: 1,
      type: "choice",
      level: "进阶理解",
      stem: "在某电化学测试中，对工作电极施加某一范围的电势后，界面未发生电子转移反应，仅观察到溶液中的物种因短程作用吸附在电极表面或发生脱附。这涉及的核心概念是？",
      options: [
        "电化学极化与塔菲尔行为",
        "非法拉第过程与特性吸附",
        "表面膜转换反应",
        "双极硫化过程"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "在施加电势时界面不发生电荷传递反应、仅界面结构变化（如吸附、脱附）属于非法拉第过程；而溶液物种依靠短程相互作用发生物理或化学吸附称为特性吸附。"
    },
    {
      id: "s1_q9",
      stageId: 1,
      type: "choice",
      level: "模拟考题",
      stem: "【实验设计模拟题】在实验室测定某电极反应的电极电势时，若错误地去掉参比电极，只用工作电极和辅助电极构成两电极体系直接测两极间电压，最主要的问题是？",
      options: [
        "玻璃电极无法测量溶液 pH",
        "隔膜会立刻失去离子交换能力",
        "工作电流流过辅助电极使其自身电位随电流波动，无法提供恒定且已知的电势基准",
        "电解质溶液中的高浓度电解质盐会全部析出"
      ],
      answerIndex: 2,
      displayAnswer: "C",
      explanation: "考题关键在于理解三电极体系为何必须把“通电流的对电极”和“测电势的参比电极”分开：若两电极体系通大电流，两极都会发生极化而电位漂移，因此必须引入几乎不通电流、电位恒定已知的参比电极作为基准。"
    },
    {
      id: "s1_q10",
      stageId: 1,
      type: "choice",
      level: "模拟考题",
      stem: "【曲线分析模拟题】测得某金属电极在 NaF 溶液中的电毛细曲线（γ-φ 曲线）在 φ = -0.45 V 处出现极大值（即 dγ/dφ = 0）。若向溶液中加入表面活性很强的阴离子，新的极大值所在电势最可能是？",
      options: [
        "-0.20 V（向正方向移动）",
        "-0.75 V（向负方向移动）",
        "仍严格保持在 -0.45 V",
        "不再存在任何界面张力"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "电毛细曲线极大值满足 dγ/dφ = 0、q = 0，对应零电荷电势 φz（本题为 -0.45 V）。加入强表面活性阴离子会发生特性吸附，导致 φz 负移，因此极大值会移向比 -0.45 V 更负的电位（如 -0.75 V）。"
    },
    {
      id: "s1_q11",
      stageId: 1,
      type: "choice",
      level: "模拟考题",
      stem: "【溶液体系分析】在配置电化学测试用电解质溶液时，除了溶剂和少量待测电活性物种外，往往还需要加入高浓度的电解质盐（如支持电解质）。结合溶液组成与电迁移知识，关于其作用说法不合理的是？",
      options: [
        "提高溶液导电能力，减小溶液内阻",
        "抑制待测电活性物种在电场作用下的电迁移",
        "构成电解质溶液的三大基本组成之一",
        "完全阻止工作电极表面形成双电层"
      ],
      answerIndex: 3,
      displayAnswer: "D",
      explanation: "高浓度电解质盐是电解质溶液三大组成（溶剂、高浓度电解质盐、电活性物种）之一，能增强导电性、降低内阻并减弱电活性物种的电迁移；它非但不会阻止双电层形成，反而使界面双电层结构更稳定。"
    },
    {
      id: "s1_q12",
      stageId: 1,
      type: "choice",
      level: "基础巩固",
      stem: "下列电极中，不属于水溶液体系常用参比电极的是？",
      options: [
        "饱和甘汞电极（SCE）",
        "Ag/AgCl 电极",
        "标准氢电极（SHE）",
        "用于测 pH 的玻璃电极"
      ],
      answerIndex: 3,
      displayAnswer: "D",
      explanation: "水溶液体系常见参比电极为 SCE、Ag/AgCl 电极与 SHE；玻璃电极的电位随溶液 pH 变化，属于离子选择性电极（膜电极），不能作参比基准。"
    },

    // ================= STAGE 2 (13题) =================
    {
      id: "s2_q1",
      stageId: 2,
      type: "fill",
      level: "基础巩固",
      stem: "电极反应的吉布斯自由能变与电极电势的关系式为 ΔrGm = ________；标准氢电极（SHE）的电极电位规定为________。",
      blanks: [
        { label: "空 1（公式右侧）", answer: "-zFE", accept: ["-zFE", "-nFE", "-zEF", "-nEF"] },
        { label: "空 2（电位数值）", answer: "0.00V", accept: ["0.00V", "0V", "0", "0.00"] }
      ],
      displayAnswer: "-zFE（或 -nFE）；0.00 V",
      explanation: "热力学基本关系将化学功 ΔrGm 与电功 zFE 联系起来；而为了建立统一的电极电位标度，规定所有温度下标准氢电极电位为 0.00 V。"
    },
    {
      id: "s2_q2",
      stageId: 2,
      type: "fill",
      level: "基础巩固",
      stem: "平衡电压下，正逆向电流相等且净电流为 0（i₀ = if = ib），此时的电流称为________，它用来描述________下电极反应能力的大小。",
      blanks: [
        { label: "空 1", answer: "交换电流", accept: ["交换电流", "交换电流密度"] },
        { label: "空 2", answer: "平衡电位", accept: ["平衡电位", "平衡电势", "平衡电压"] }
      ],
      displayAnswer: "交换电流；平衡电位",
      explanation: "平衡状态是动态平衡而非反应停止，正逆电流数值相等且互为相反，其大小即为交换电流 i₀，直观反映平衡电位下电极反应速率本征快慢。"
    },
    {
      id: "s2_q3",
      stageId: 2,
      type: "fill",
      level: "基础巩固",
      stem: "超电势足够大时，BV 方程可简化为________，其数学表达式为 η = ________。",
      blanks: [
        { label: "空 1（公式名称）", answer: "塔菲尔公式", accept: ["塔菲尔公式", "Tafel公式", "塔菲尔方程", "Tafel方程"] },
        { label: "空 2（右侧表达式）", answer: "a + b lg i", accept: ["a+blgi", "a + b lg i", "a+blogi", "a + b log i"] }
      ],
      displayAnswer: "塔菲尔公式；a + b lg i",
      explanation: "当电极处于高超电势区时，反向反应电流可忽略不计，Butler-Volmer 方程由此简化为半对数线性关系 η = a + b lg i（塔菲尔公式）。"
    },
    {
      id: "s2_q4",
      stageId: 2,
      type: "fill",
      level: "基础巩固",
      stem: "电解质溶液中物质传递的三种基本机制分别是________、________和________。",
      blanks: [
        { label: "空 1", answer: "扩散", accept: ["扩散"] },
        { label: "空 2", answer: "电迁移", accept: ["电迁移"] },
        { label: "空 3", answer: "对流", accept: ["对流"] }
      ],
      displayAnswer: "扩散；电迁移；对流",
      explanation: "溶液中离子或分子到达或离开电极表面主要依靠三种方式：浓度梯度驱动的扩散、电场驱动的电迁移、外力或密度差引起的对流。"
    },
    {
      id: "s2_q5",
      stageId: 2,
      type: "fill",
      level: "基础巩固",
      stem: "电极反应速率完全由电子转移步骤控制时引起的极化称为________；由电极表面与溶液本体浓度差别引起的极化叫________。",
      blanks: [
        { label: "空 1", answer: "电化学极化", accept: ["电化学极化", "活化极化"] },
        { label: "空 2", answer: "浓差极化", accept: ["浓差极化"] }
      ],
      displayAnswer: "电化学极化；浓差极化",
      explanation: "不同动力学控制步骤对应不同极化：电荷传递（电子转移）慢引起电化学极化；液相传质跟不上、界面浓度偏离本体浓度引起浓差极化。"
    },
    {
      id: "s2_q6",
      stageId: 2,
      type: "fill",
      level: "基础巩固",
      stem: "循环伏安法中，峰电位差 Δφp 常用于________；对于可逆单电子体系，Δφp 约为________ mV。",
      blanks: [
        { label: "空 1（用途）", answer: "判断电极反应可逆性", accept: ["判断电极反应可逆性", "判断可逆性", "电极反应可逆性"] },
        { label: "空 2（数值）", answer: "59", accept: ["59", "59mV"] }
      ],
      displayAnswer: "判断电极反应可逆性；59",
      explanation: "在循环伏安曲线中，氧化峰与还原峰电位之差 Δφp ≈ 59/n mV 是可逆体系的重要判据，单电子转移（n = 1）时约为 59 mV。"
    },
    {
      id: "s2_q7",
      stageId: 2,
      type: "choice",
      level: "进阶理解",
      stem: "已知物质 X 氧化态的标准电极电位比物质 Y 氧化态的标准电极电位更正，据此能判断出什么？",
      options: [
        "X 的氧化态物质氧化性比 Y 更强",
        "Y 的氧化态物质氧化性比 X 更强",
        "X 的反应一定属于不可逆过程",
        "X 在测定中不需要参比电极"
      ],
      answerIndex: 0,
      displayAnswer: "A",
      explanation: "热力学基本结论：标准电极电位越正，说明氧化态物种越容易得电子发生还原反应，即氧化态物质的氧化性越强。"
    },
    {
      id: "s2_q8",
      stageId: 2,
      type: "choice",
      level: "模拟考题",
      stem: "【热力学计算模拟题】某可逆原电池的总反应转移电子数 z = 2，在某温度下测得该电池电动势 E = 1.10 V（法拉第常数 F 取 96500 C/mol）。该电池反应的摩尔吉布斯自由能变 ΔrGm 约为？",
      options: [
        "+212.3 kJ/mol",
        "-212.3 kJ/mol",
        "-106.15 kJ/mol",
        "+106.15 kJ/mol"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "代入公式 ΔrGm = -zFE = -2 × 96500 C/mol × 1.10 V = -212300 J/mol = -212.3 kJ/mol。注意不要漏掉负号和电子转移数 z = 2。"
    },
    {
      id: "s2_q9",
      stageId: 2,
      type: "choice",
      level: "模拟考题",
      stem: "【机理判断模拟题】在电极反应中，溶液中的初始物质 A 本身不直接得失电子，而是先通过均相化学反应转化为中间体 B，随后 B 在电极上获得电子生成产物 P。该过程符合哪种反应机理？",
      options: [
        "EC 机理",
        "CE 机理",
        "催化机理",
        "简单电子迁移"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "C 代表化学步骤，E 代表电子转移步骤（e⁻）。题目中“先发生化学转化为 B（C），再在电极上得电子（E）”，顺序为 C → E，即 CE 机理。"
    },
    {
      id: "s2_q10",
      stageId: 2,
      type: "choice",
      level: "模拟考题",
      stem: "【实验分析模拟题】用循环伏安法研究一个确定为单电子转移的氧化还原体系，实测其氧化峰和还原峰的电位差 Δφp = 148 mV。与标准判据对比后可得出的最合理判断是？",
      options: [
        "该体系完全符合可逆单电子电极过程",
        "该电极过程偏离可逆性，可逆性较差",
        "该过程属于不发生电荷传递的非法拉第过程",
        "该测试证明扩散系数为零"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "可逆单电子体系的理论峰电位差约为 59 mV。实测 Δφp = 148 mV 远大于 59 mV，说明存在明显的电极反应动力学阻力，电极反应可逆性较差（偏离可逆）。"
    },
    {
      id: "s2_q11",
      stageId: 2,
      type: "choice",
      level: "模拟考题",
      stem: "【动力学排查模拟题】某电化学反应在稳态测试中发现电流达到极限值、不再随电势升高明显增大，但只要加速搅拌溶液（或提高旋转圆盘电极转速），电流立刻显著上升。这说明该反应主要受什么控制？",
      options: [
        "完全受电子转移步骤控制（电化学极化）",
        "主要受溶液传质导致的浓差极化控制，加强对流减小了表面与本体的浓度差",
        "完全受非法拉第吸附控制",
        "受电极表面膜转换电阻控制"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "搅拌或旋转圆盘电极增强的是“对流”传质。若增强对流使电流明显增大，说明此前限制反应速率的是液相传质慢引起的表面与本体浓度差，即浓差极化占主导；若完全是电化学极化，搅拌对电流影响极小。"
    },
    {
      id: "s2_q12",
      stageId: 2,
      type: "choice",
      level: "进阶理解",
      stem: "关于电极反应种类及其典型实例的匹配，下列说法完全正确的一组是？",
      options: [
        "Pt 电极上 Fe³⁺ 还原为 Fe²⁺：表面膜转换",
        "PbO₂ 还原为 PbSO₄：表面膜转换",
        "Cu²⁺ 在 Cu 电极上还原为 Cu：简单电子迁移",
        "碱介质中丙烯腈的还原：腐蚀反应"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "A 项 Fe³⁺/Fe²⁺ 属于简单电子迁移；B 项 PbO₂ 变为 PbSO₄ 是固相表面膜的转换，正确；C 项 Cu²⁺ 还原为金属 Cu 属于金属沉积反应；D 项丙烯腈还原属于伴随化学反应的电子迁移。"
    },
    {
      id: "s2_q13",
      stageId: 2,
      type: "choice",
      level: "模拟考题",
      stem: "【概念深度辨析】为什么有法拉第电流通过时，实际阴极电势通常需要比平衡电极电势更负（或阳极更正）才能持续驱动反应？这在电化学中揭示了极化的什么本质？",
      options: [
        "因为平衡电位下没有电子存在",
        "因为极化的本质是克服电极过程阻力，需要额外付出能量（产生超电势）",
        "因为工作电极与参比电极短路",
        "因为扩散总是从低浓度流向高浓度"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "平衡电位下净电流为零；一旦有净的法拉第电流流过，就必须克服电子转移、液相传质等电极过程阻力，因此必须额外付出能量使电极电势偏离平衡值，这就是极化的本质。"
    },

    // ================= STAGE 3 (13题) =================
    {
      id: "s3_q1",
      stageId: 3,
      type: "fill",
      level: "基础巩固",
      stem: "电催化中催化剂本身发生氧化还原反应并成为底物电荷传递媒介体的过程称为________，又称________；评价电催化剂活性常用________。",
      blanks: [
        { label: "空 1", answer: "氧化还原电催化", accept: ["氧化还原电催化"] },
        { label: "空 2", answer: "媒介体电催化", accept: ["媒介体电催化"] },
        { label: "空 3（评价方法）", answer: "循环伏安法", accept: ["循环伏安法", "CV", "CV法"] }
      ],
      displayAnswer: "氧化还原电催化；媒介体电催化；循环伏安法",
      explanation: "此类催化剂像“电子穿梭媒介”一样自身循环被氧化还原，因此又叫媒介体电催化；通过循环伏安法可以直观观察催化峰电流和过电位来评价活性。"
    },
    {
      id: "s3_q2",
      stageId: 3,
      type: "fill",
      level: "基础巩固",
      stem: "金属的析氢过电位与 M-H 吸附能有关，当 M-H 吸附能处于________时析氢反应速率最快，这种规律称为________。",
      blanks: [
        { label: "空 1", answer: "中等值", accept: ["中等值", "适中", "中间值"] },
        { label: "空 2", answer: "火山型曲线", accept: ["火山型曲线", "火山曲线"] }
      ],
      displayAnswer: "中等值；火山型曲线",
      explanation: "析氢既需要氢原子吸附成中间体，又需要脱附生成 H₂。吸附能太弱难吸附，太强难脱附，因此中等吸附能速率最高，图像呈火山形状。"
    },
    {
      id: "s3_q3",
      stageId: 3,
      type: "fill",
      level: "基础巩固",
      stem: "电池电动势 E 又称________；无负荷情况下电池电压称为________；带载工作电压的影响因素中核心的一项是________。",
      blanks: [
        { label: "空 1", answer: "理论电压", accept: ["理论电压"] },
        { label: "空 2", answer: "开路电压", accept: ["开路电压"] },
        { label: "空 3", answer: "内阻", accept: ["内阻"] }
      ],
      displayAnswer: "理论电压；开路电压；内阻",
      explanation: "电动势是热力学理论电压；开路电压是无外部负载时的实测电压，通常等于电动势；一旦接通负载流过电流，电池内阻和极化都会使工作电压低于开路电压。"
    },
    {
      id: "s3_q4",
      stageId: 3,
      type: "fill",
      level: "基础巩固",
      stem: "电池理论容量由法拉第定律计算，公式为 C = ________；单位质量或单位体积电池所输出的能量称为________。",
      blanks: [
        { label: "空 1（公式右侧）", answer: "mzF/M", accept: ["mzF/M", "mnF/M", "(mzF)/M"] },
        { label: "空 2", answer: "比能量", accept: ["比能量"] }
      ],
      displayAnswer: "mzF/M；比能量",
      explanation: "m/M 为活性物质摩尔数，z 为每摩尔反应转移电子数，F 为法拉第常数（约 26.8 Ah/mol）；比能量单位为 W·h·kg⁻¹ 或 W·h·L⁻¹，用来衡量能量密度。"
    },
    {
      id: "s3_q5",
      stageId: 3,
      type: "fill",
      level: "基础巩固",
      stem: "铅酸蓄电池的额定电压为________，实现密封的关键是________，其充放电可逆转化遵循________理论。",
      blanks: [
        { label: "空 1", answer: "2V", accept: ["2V", "2 V", "2"] },
        { label: "空 2", answer: "氧气复合原理", accept: ["氧气复合原理", "氧复合原理"] },
        { label: "空 3", answer: "双极硫化", accept: ["双极硫化", "双极硫化理论"] }
      ],
      displayAnswer: "2 V；氧气复合原理；双极硫化",
      explanation: "单格铅酸蓄电池额定电压为 2 V；正极产生的氧气扩散到负极被还原复合，从而避免失水实现密封；放电时正负极都变成难溶 PbSO₄，充电复原。"
    },
    {
      id: "s3_q6",
      stageId: 3,
      type: "fill",
      level: "基础巩固",
      stem: "氢镍电池负极采用混合稀土贮氢合金 LaNiHₓ 或钛镍合金________；锂离子电池以________等碳材料作负极；碱性 Cd/Ni 电池中加入石墨粉是为了________。",
      blanks: [
        { label: "空 1", answer: "MHx", accept: ["MHx", "MHₓ"] },
        { label: "空 2", answer: "天然石墨", accept: ["天然石墨", "石墨"] },
        { label: "空 3", answer: "增加导电性", accept: ["增加导电性", "提高导电性", "增强导电性"] }
      ],
      displayAnswer: "MHₓ；天然石墨；增加导电性",
      explanation: "氢镍电池采用贮氢合金（LaNiHₓ 或钛镍合金 MHₓ）作负极；锂离子电池以天然石墨等碳材料为负极；Cd/Ni 电池活性物质导电能力不足，加入石墨粉可提高电极导电性。"
    },
    {
      id: "s3_q7",
      stageId: 3,
      type: "choice",
      level: "模拟考题",
      stem: "【催化剂筛选模拟题】科研人员对比甲、乙、丙三种金属催化剂的析氢性能：甲与氢的 M-H 吸附能极弱，乙处于中等值，丙的 M-H 吸附能极强。结合电催化规律判断，析氢速率最快的是？",
      options: [
        "甲，因为吸附越弱越容易脱离",
        "丙，因为吸附越强越容易捕获质子",
        "乙，因为处于火山型曲线顶端，中等 M-H 吸附能使析氢反应速率最快",
        "三者反应速率完全相同"
      ],
      answerIndex: 2,
      displayAnswer: "C",
      explanation: "根据火山型曲线，析氢反应速率对 M-H 吸附能呈先升后降趋势：吸附过弱难以形成吸附态中间体，吸附过强则产物难以脱附，只有乙（中等吸附能）反应速率最快。"
    },
    {
      id: "s3_q8",
      stageId: 3,
      type: "choice",
      level: "模拟考题",
      stem: "【电池倍率计算题】某电池的额定容量为 10 Ah，现用 20 A 的恒定电流对其进行放电测试。该测试对应的放电倍率和理想条件下可持续放电的时间分别是？",
      options: [
        "0.5 h⁻¹；2 h",
        "2 h⁻¹；0.5 h",
        "200 h⁻¹；10 h",
        "10 h⁻¹；20 h"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "放电倍率 = 放电电流 ÷ 额定容量 = 20 A ÷ 10 Ah = 2 h⁻¹（通常称 2C 放电）；理想条件下放电时间 = 额定容量 ÷ 放电电流 = 10 Ah ÷ 20 A = 0.5 h。"
    },
    {
      id: "s3_q9",
      stageId: 3,
      type: "choice",
      level: "模拟考题",
      stem: "【法拉第理论容量计算题】某锌电池负极活性物质为 Zn（摩尔质量 M = 65 g/mol，反应时每个锌原子失去 2 个电子即 z = 2，取 F ≈ 26.8 Ah/mol）。若完全消耗 65 g 纯锌，理论上放出的电量约为？",
      options: [
        "13.4 Ah",
        "26.8 Ah",
        "53.6 Ah",
        "107.2 Ah"
      ],
      answerIndex: 2,
      displayAnswer: "C",
      explanation: "代入法拉第定律理论容量公式 C = mzF / M = (65 × 2 × 26.8) / 65 = 53.6 Ah。记住 1 mol 电子对应 26.8 Ah 即可快速心算此类考题。"
    },
    {
      id: "s3_q10",
      stageId: 3,
      type: "choice",
      level: "模拟考题",
      stem: "【铅酸电池过程分析】根据铅酸蓄电池的“双极硫化理论”，当铅酸蓄电池正在对外供电（放电）时，正极（PbO₂）与负极（Pb）活性物质最终的变化是？",
      options: [
        "正极变为 Pb，负极变为 PbO₂",
        "正负极活性物质均转变为难溶的 PbSO₄",
        "正极析出氢气，负极生成 KOH",
        "正负极均溶解生成可溶性的 Pb(NO₃)₂"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "双极硫化理论的核心就是：铅酸蓄电池放电时，无论正极（PbO₂）还是负极（Pb），活性物质最终都转化成难溶的硫酸铅（PbSO₄）；充电时再分别恢复为 PbO₂ 和 Pb。"
    },
    {
      id: "s3_q11",
      stageId: 3,
      type: "choice",
      level: "进阶理解",
      stem: "在电催化体系中，下列各项中主要属于“影响电催化活性的微观/表面及环境因子”，而非对催化剂提出的宏观“电催化性能因素”的是？",
      options: [
        "催化剂的结构与组成、载量、表面微观结构和形貌",
        "导电性、电化学稳定性",
        "隔膜是否为多孔膜",
        "电池的工作电压"
      ],
      answerIndex: 0,
      displayAnswer: "A",
      explanation: "要区分两组并列概念：电催化性能的三个宏观因素是导电性、高催化活性、电化学稳定性；而具体影响电催化活性的因子包括催化剂的结构与组成、氧化还原电势、载量、表面微观结构形貌以及溶液中的化学环境。"
    },
    {
      id: "s3_q12",
      stageId: 3,
      type: "choice",
      level: "模拟考题",
      stem: "【电池故障诊断题】两块完全相同的电池出现不同现象：电池甲充满电搁置一个月未使用，容量明显下降；电池乙在大电流供电瞬间，端电压立刻大幅跌落并低于开路电压。造成甲、乙现象的原因依次是？",
      options: [
        "自放电；电池内阻（与极化）引起的压降",
        "氧阴极四电子还原；火山型曲线",
        "双极硫化；特性吸附",
        "电结晶；化学镀"
      ],
      answerIndex: 0,
      displayAnswer: "A",
      explanation: "搁置不用时的容量损失源于电池内部自发过程，称为“自放电”；而接通大电流时，工作电压因受到电池“内阻”及极化阻力影响而低于无负荷时的开路电压。"
    },
    {
      id: "s3_q13",
      stageId: 3,
      type: "choice",
      level: "进阶理解",
      stem: "关于锌空气电池，下列关于其正极、负极、电解液和活性物质的说法完全正确的是？",
      options: [
        "负极 Zn，正极 MnO₂，电解液 H₂SO₄",
        "负极 Zn，正极 O₂（活性物质为空气中的 O₂），集电器为 Zn 和碳，电解液 KOH",
        "负极 Pb，正极 O₂，电解液 NH₄Cl",
        "负极 Cd，正极 NiOOH，电解液 KOH"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "锌空气电池以金属 Zn 为负极、空气中的 O₂ 为正极活性物质，集电器为 Zn 和碳，使用碱性 KOH 作为电解液。A 混淆了锰锌与铅酸，C 为混搭错误，D 为碱性 Cd/Ni 电池。"
    },

    // ================= STAGE 4 (12题) =================
    {
      id: "s4_q1",
      stageId: 4,
      type: "fill",
      level: "基础巩固",
      stem: "简单金属离子还原过程依次包括：________、________、________和________。",
      blanks: [
        { label: "步骤 1", answer: "液相传质", accept: ["液相传质"] },
        { label: "步骤 2", answer: "前置转化", accept: ["前置转化"] },
        { label: "步骤 3", answer: "电荷传递", accept: ["电荷传递", "电子转移"] },
        { label: "步骤 4", answer: "电结晶", accept: ["电结晶"] }
      ],
      displayAnswer: "液相传质；前置转化；电荷传递；电结晶",
      explanation: "金属离子从溶液本体到达表面并长成金属镀层需经历四步：先通过液相传质到达界面，经前置化学/配位转化后发生电荷传递还原成原子，最后在晶格上排列形成电结晶。"
    },
    {
      id: "s4_q2",
      stageId: 4,
      type: "fill",
      level: "基础巩固",
      stem: "两种金属能够实现共沉积形成合金的基本条件是它们具有相近的________。",
      blanks: [
        { label: "空 1", answer: "析出电势", accept: ["析出电势", "析出电位"] }
      ],
      displayAnswer: "析出电势",
      explanation: "若两种金属的析出电势相差过大，电位更正的金属会单独优先析出；只有让两者的析出电势接近，才能同时还原实现合金共沉积。"
    },
    {
      id: "s4_q3",
      stageId: 4,
      type: "fill",
      level: "基础巩固",
      stem: "化学镀即无电镀，又称________；化学镀镍常用的还原剂是________（化学式为________）。",
      blanks: [
        { label: "空 1", answer: "自催化镀", accept: ["自催化镀"] },
        { label: "空 2（中文名）", answer: "次磷酸钠", accept: ["次磷酸钠"] },
        { label: "空 3（化学式）", answer: "NaH2PO2", accept: ["NaH2PO2", "NaH₂PO₂"] }
      ],
      displayAnswer: "自催化镀；次磷酸钠；NaH₂PO₂",
      explanation: "化学镀不依靠外部电源，靠还原剂提供电子使金属离子在具有催化活性的基体表面自发还原析出（故称自催化镀），镀镍最典型还原剂为次磷酸钠 NaH₂PO₂。"
    },
    {
      id: "s4_q4",
      stageId: 4,
      type: "fill",
      level: "基础巩固",
      stem: "镀铬的主盐是 CrO₃（又称________），镀液中硫酸和铬酐的质量比约为________ : 100。",
      blanks: [
        { label: "空 1（俗称）", answer: "铬酐", accept: ["铬酐"] },
        { label: "空 2（比例范围）", answer: "0.5~0.7", accept: ["0.5~0.7", "0.5 ~ 0.7", "0.5-0.7"] }
      ],
      displayAnswer: "铬酐；0.5 ~ 0.7",
      explanation: "镀铬主盐为三氧化铬 CrO₃（铬酐，含铬酸+重铬酸），必须加入微量硫酸（硫酸与铬酐比约 0.5 ~ 0.7 : 100）才能顺利镀出铬层。"
    },
    {
      id: "s4_q5",
      stageId: 4,
      type: "fill",
      level: "基础巩固",
      stem: "金属阳极氧化是指通过电化学氧化使金属表面生成一层________的过程；铁在硫酸溶液中的阳极氧化曲线主要包含________、________和________。",
      blanks: [
        { label: "空 1（生成物）", answer: "氧化物膜", accept: ["氧化物膜", "氧化膜"] },
        { label: "空 2（区域一）", answer: "活化区", accept: ["活化区"] },
        { label: "空 3（区域二）", answer: "稳定钝化区", accept: ["稳定钝化区", "钝化区"] },
        { label: "空 4（区域三）", answer: "过钝化区", accept: ["过钝化区"] }
      ],
      displayAnswer: "氧化物膜；活化区；稳定钝化区；过钝化区",
      explanation: "阳极氧化利用阳极极化在金属表面形成保护性氧化物膜；铁在硫酸中的典型阳极曲线会经历金属溶解的活化区、成膜保护的稳定钝化区以及膜破坏溶解的过钝化区。"
    },
    {
      id: "s4_q6",
      stageId: 4,
      type: "choice",
      level: "模拟考题",
      stem: "【工艺选型模拟题】某复杂精密零件内部有许多细深孔，甚至包含非导体表面，要求不用外接直流电源就能在其表面均匀镀覆一层金属镍。最合理的工艺与核心药品选择是？",
      options: [
        "普通电镀工艺，采用 PbO₂ 作阳极",
        "化学镀（自催化镀），使用次磷酸钠 NaH₂PO₂ 作还原剂",
        "金属阳极氧化，使用 H₂SO₄ 水溶液",
        "CrO₃ 镀铬工艺，按硫酸与铬酐 0.5~0.7 : 100 配制"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "题意明确要求“无需外接电源”且需在复杂或非导体表面均匀镀镍，这正是化学镀（无电镀/自催化镀）的典型应用场景，且化学镀镍常用还原剂为次磷酸钠 NaH₂PO₂。"
    },
    {
      id: "s4_q7",
      stageId: 4,
      type: "choice",
      level: "模拟考题",
      stem: "【合金共沉积分析题】在电镀合金时，测得金属 M 与金属 N 在简单盐溶液中的析出电势相差高达 1.2 V，结果总是其中一种金属先单独析出。从基本条件来看，要实现 M 与 N 共沉积形成合金，核心是要？",
      options: [
        "增大镀液中的双电层电容",
        "设法使两金属具有相近的析出电势",
        "将两者都变成一次电池",
        "提高工作电势使其进入过钝化区"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "金属共沉积形成合金的基本条件就是两金属具有相近的析出电势。若析出电势相差太大，只能逐一析出而无法共沉积成合金。"
    },
    {
      id: "s4_q8",
      stageId: 4,
      type: "choice",
      level: "模拟考题",
      stem: "【钝化曲线分析题】观察铁在硫酸溶液中的阳极氧化曲线，当阳极电势跨过活化区并进入“稳定钝化区”时，金属铁的表面状态和行为是？",
      options: [
        "表面未形成任何膜，铁以最大速率溶解",
        "表面生成了一层氧化物膜，抑制阳极进一步溶解",
        "铁作为负极正在释放电子生成氢气泡",
        "表面发生金属电结晶使铁越镀越厚"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "在活化区金属持续溶解；进入稳定钝化区后，通过电化学氧化在铁表面生成了致密的氧化物膜，使溶解电流骤降；只有继续升高电势进入过钝化区，钝化膜才会被破坏。"
    },
    {
      id: "s4_q9",
      stageId: 4,
      type: "choice",
      level: "模拟考题",
      stem: "【跨章综合 · 一+四章】在简单金属离子电沉积的四步骤中，如果镀液中主盐浓度很低且完全不进行搅拌，最先成为反应瓶颈、并引发严重极化的步骤与极化类型分别是？",
      options: [
        "电结晶受阻；电化学极化",
        "液相传质受阻；浓差极化",
        "前置转化受阻；非法拉第过程",
        "电荷传递受阻；自放电"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "主盐浓度低且不搅拌（缺少对流辅助），直接限制第一步“液相传质”，导致电极表面离子消耗后得不到及时补充，表面与本体浓度差拉大，从而引起严重的“浓差极化”。"
    },
    {
      id: "s4_q10",
      stageId: 4,
      type: "choice",
      level: "模拟考题",
      stem: "【跨章综合 · 实验表征选型】某研究小组依次要完成三项表征：① 评价新合成的电催化剂活性与反应可逆性；② 测定稀溶液中某电极的零电荷电势 φz；③ 测定铁电极在硫酸中的钝化区间。对应的合理方法组合是？",
      options: [
        "① 循环伏安法；② 微分电容曲线法；③ 阳极氧化（极化）曲线",
        "① 恒电位阶跃法；② 塔菲尔公式；③ 循环伏安法",
        "① 化学镀；② 双极硫化法；③ 旋转圆盘电极法",
        "① 微分电容曲线法；② 循环伏安法；③ 氧气复合法"
      ],
      answerIndex: 0,
      displayAnswer: "A",
      explanation: "评价电催化剂活性及用 Δφp 判断可逆性均采用循环伏安法；测定稀溶液零电荷电势 φz 采用微分电容曲线法（或电毛细曲线法）；确定活化区、稳定钝化区与过钝化区则需要测阳极氧化曲线。"
    },
    {
      id: "s4_q11",
      stageId: 4,
      type: "choice",
      level: "模拟考题",
      stem: "【配液计算模拟题】配制每升含主盐铬酐（CrO₃）200 g 的镀铬液，按硫酸与铬酐 0.5 ~ 0.7 : 100 的质量比计算，每升镀液中应加入硫酸多少克？",
      options: [
        "0.1 ~ 0.14 g",
        "1.0 ~ 1.4 g",
        "10 ~ 14 g",
        "50 ~ 70 g"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "硫酸用量 = 200 g × (0.5 ~ 0.7) / 100 = 1.0 ~ 1.4 g。配液时掌握 0.5 ~ 0.7 : 100 的百分比关系即可准确换算。"
    },
    {
      id: "s4_q12",
      stageId: 4,
      type: "choice",
      level: "模拟考题",
      stem: "【全书终极综合辨析】下列跨章节结论的综合表述中，完全正确的一项是？",
      options: [
        "平衡电压下净电流为 0，说明平衡电位下正逆反应速率都是 0",
        "心脏起搏器电池高度强调可靠性，而一次电池的特点是放电后不能通过充电复原",
        "非法拉第过程伴随强烈的电荷传递反应，且符合塔菲尔公式",
        "决速步活化能越大，催化剂活性越高、反应速率越快"
      ],
      answerIndex: 1,
      displayAnswer: "B",
      explanation: "逐项核对：A 错在平衡电位下是动态平衡（i₀ = if = ib ≠ 0）；B 正确（心脏起搏器电池兼备可靠性，一次电池放电后不可充电复原）；C 错在非法拉第过程不发生电荷传递反应，塔菲尔公式适用于大超电势下的法拉第电子转移过程；D 错在决速步活化能越高，反应速率 v 越低。"
    }
  ]
};
