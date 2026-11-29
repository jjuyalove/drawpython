/* ===== 앱: 화면 구성 · 미션 · 진행도 ===== */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const STORE_KEY = 'ptl_progress_v1';
  const DRAFT_KEY = 'ptl_drafts_v1';

  const state = {
    tabId: 'free',
    toolId: 'free-empty',
    toolByTab: { free: 'free-empty', s1: 's1-circle', s2: 's2-flower', s3: 's3-card' },
    drafts: {},
    progress: { s1: {}, s2: {}, s3: { done: false } },
    guideOpen: { print: false, turtle: false },
    font: 14,
    lastEval: null,
    mtab: 'tools'
  };

  const isMobile = () => window.matchMedia('(max-width: 900px)').matches;

  /* 모바일에서 편집기가 숨겨져 있으면 코드 탭으로 먼저 전환 */
  function withEditor(fn) {
    if (isMobile() && state.mtab !== 'code') {
      setMTab('code');
      setTimeout(fn, 90);
    } else fn();
  }

  /* 모바일 탭 전환 */
  function setMTab(name) {
    state.mtab = name;
    document.body.classList.remove('mtab-tools', 'mtab-code', 'mtab-out');
    document.body.classList.add('mtab-' + name);
    document.querySelectorAll('.mtab').forEach(b => b.classList.toggle('active', b.dataset.mtab === name));
    if (name === 'out') setTimeout(fitStage, 40);
  }
  window.setMTab = setMTab;

  /* ---------- 저장/불러오기 ---------- */
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && p.s1 && p.s2 && p.s3) state.progress = p;
      }
    } catch (e) { }
  }
  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state.progress)); } catch (e) { }
  }
  function saveDrafts() {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(state.drafts)); } catch (e) { }
  }
  let draftTimer = null;
  function saveDraftsSoon() {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDrafts, 400);
  }
  function loadDrafts() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (d && typeof d === 'object') state.drafts = d;
      }
    } catch (e) { }
  }

  /* ---------- 도우미 ---------- */
  const stageOf = (id) => LESSONS.find(l => l.id === id);
  const toolOf = (id) => {
    for (const s of LESSONS) { const t = s.tools.find(x => x.id === id); if (t) return t; }
    return null;
  };
  const currentStage = () => stageOf(state.tabId);
  const currentTool = () => toolOf(state.toolId);

  function stripComments(src) {
    return src.split('\n').map(line => {
      let q = null;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (q) {
          if (c === '\\') { i++; continue; }
          if (c === q) q = null;
        } else if (c === '"' || c === "'") q = c;
        else if (c === '#') return line.slice(0, i);
      }
      return line;
    }).join('\n');
  }

  function sectionText(raw, n) {
    const re = /═+\s*(\d+)단계/g;
    let m, start = -1, end = raw.length;
    while ((m = re.exec(raw))) {
      const num = parseInt(m[1], 10);
      if (start < 0 && num === n) { start = m.index; }
      else if (start >= 0 && num !== n) { end = m.index; break; }
    }
    return start < 0 ? '' : raw.slice(start, end);
  }

  function stepOk(tool, step, code) {
    let target = code;
    if (tool.sectioned && step.section) target = sectionText(code, step.section);
    target = stripComments(target);
    try { return new RegExp(step.test, 'i').test(target); } catch (e) { return false; }
  }

  const blankCount = (code) => (code.match(/____/g) || []).length;

  function isStageCleared(id) {
    if (id === 's3') return !!state.progress.s3.done;
    const p = state.progress[id] || {};
    return Object.keys(p).some(k => p[k]);
  }

  /* ---------- 왼쪽: 미션 진행 ---------- */
  function renderMission() {
    const pills = $('#mission-pills');
    const stages = [
      { id: 's1', n: '1', name: '도형 마스터' },
      { id: 's2', n: '2', name: '반복 아티스트' },
      { id: 's3', n: '3', name: '나만의 명함 만들기' }
    ];
    pills.innerHTML = stages.map(s => {
      const done = isStageCleared(s.id);
      const active = state.tabId === s.id;
      return '<button class="stage-pill c' + s.n + (done ? ' done' : '') + (active ? ' active' : '') + '" data-stage="' + s.id + '">' +
        '<span class="num">' + (done ? '✓' : s.n) + '</span><span>' + s.name + '</span></button>';
    }).join('');
    $$('.stage-pill', pills).forEach(b => b.addEventListener('click', () => selectTab(b.dataset.stage)));

    const cleared = stages.filter(s => isStageCleared(s.id)).length;
    $('#clear-count').textContent = cleared + ' / 3 클리어';
    $$('#progress-bar i').forEach((el, i) => el.classList.toggle('on', i < cleared));
  }

  /* ---------- 탭 ---------- */
  function renderTabs() {
    const tabs = $('#tabs');
    tabs.innerHTML = LESSONS.map(s => {
      const done = s.stage > 0 && isStageCleared(s.id);
      const active = state.tabId === s.id;
      const badgeCls = s.stage > 0 ? ('c' + s.stage) : 'free';
      return '<button class="tab' + (active ? ' active' : '') + '" data-tab="' + s.id + '">' +
        '<b><span class="tbadge ' + badgeCls + '">' + s.badge + '</span>' + s.name + (done ? ' ✓' : '') + '</b><span>' + s.sub + '</span></button>';
    }).join('');
    $$('.tab', tabs).forEach(b => b.addEventListener('click', () => selectTab(b.dataset.tab)));
  }

  /* ---------- 도구 목록 ---------- */
  function renderTools() {
    const stage = currentStage();
    const box = $('#tool-list');
    const label = $('#tool-label');
    if (stage.id === 's3') {
      label.textContent = '카드 단계 (누르면 그 단계로 이동)';
      const tool = stage.tools[0];
      box.innerHTML = tool.steps.map((st, i) =>
        '<button class="tool" data-section="' + (i + 1) + '">' +
        '<span class="t-emoji">' + ['🖼️', '🏷️', '🌸', '🙂', '🏫'][i] + '</span>' +
        '<span class="t-name">' + (i + 1) + '단계</span>' +
        '<span class="t-sub">' + ['테두리', '회사명', '스피로그래프', '닉네임', '학교-반번호이름'][i] + '</span>' +
        '</button>').join('');
      $$('.tool', box).forEach(b => b.addEventListener('click', () => {
        Editor.scrollToSection(parseInt(b.dataset.section, 10));
        b.classList.add('active');
        setTimeout(() => b.classList.remove('active'), 900);
      }));
      return;
    }
    label.textContent = '도구 · 예제';
    box.innerHTML = stage.tools.map(t => {
      const done = stage.stage > 0 && state.progress[stage.id] && state.progress[stage.id][t.id];
      return '<button class="tool' + (t.id === state.toolId ? ' active' : '') + (done ? ' done' : '') + '" data-tool="' + t.id + '">' +
        '<span class="t-done">✓</span>' +
        '<span class="t-emoji">' + t.emoji + '</span>' +
        '<span class="t-name">' + t.name + '</span>' +
        '<span class="t-sub">' + t.sub + '</span></button>';
    }).join('');
    $$('.tool', box).forEach(b => b.addEventListener('click', () => selectTool(b.dataset.tool)));
  }

  /* ---------- 코드 흐름 ---------- */
  /* 단계 하나 = 카드 한 장: 큰 번호 + 쉬운 한 줄 + 명령어 칩 */
  function flowCard(st, i, extra) {
    const isLoopHead = !!(st.loop && st.loopHead);
    return '<div class="step' + (extra || '') + '" data-i="' + i + '">' +
      '<span class="dot">' + (isLoopHead ? '🔁' : (i + 1)) + '</span>' +
      '<div class="s-body">' +
        (isLoopHead ? '<span class="loop-badge">' + escapeHtml(st.loop) + ' 반복</span>' : '') +
        '<div class="s-text">' + escapeHtml(st.easy || st.text) + '</div>' +
        (st.cmd ? '<code class="s-cmd">' + escapeHtml(st.cmd) + '</code>' : '') +
      '</div>' +
      '<span class="s-mark"></span></div>';
  }

  /* 반복 구간은 들여쓰기 + 왼쪽 띠로 묶어 한눈에 보이게 */
  function flowStepsHtml(steps) {
    let out = '';
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      if (st.loop && st.loopHead) {
        out += flowCard(st, i, ' loop-head');
        const body = [];
        let j = i + 1;
        while (j < steps.length && steps[j].loop === st.loop) { body.push(j); j++; }
        if (body.length) {
          out += '<div class="loop-body">' +
            body.map(k => flowCard(steps[k], k, '')).join('') + '</div>';
        }
        i = j - 1;
      } else {
        out += flowCard(st, i, '');
      }
      if (i < steps.length - 1) out += '<div class="step-arrow">↓</div>';
    }
    return out;
  }

  /* ── 빈 에디터 탭: 왼쪽에 print() 사용법 + 터틀 사용법 (누르면 펼쳐지는 아코디언) ── */
  function renderGuide(stage, tool) {
    const guides = [
      { key: 'print', g: window.PRINT_GUIDE },
      { key: 'turtle', g: window.TURTLE_GUIDE }
    ].filter(x => x.g);
    if (!guides.length) return;
    $('#flow-title').textContent = '이렇게 써요';
    $('#flow-sub').textContent = '눌러서 펼치기';
    $('#flow-tip').textContent = (tool && tool.tip) || stage.intro || '';

    const html = guides.map(({ key, g }) => {
      const open = !!state.guideOpen[key];
      let body = '<div class="pguide-intro">' + escapeHtml(g.intro) + '</div>';
      body += g.items.map(it =>
        '<div class="pcard">' +
          '<div class="pcard-head"><span class="pemoji">' + it.emoji + '</span>' +
            '<b>' + escapeHtml(it.t) + '</b></div>' +
          (it.d ? '<p class="pdesc">' + escapeHtml(it.d) + '</p>' : '') +
          '<pre class="pcode"><code>' + escapeHtml(it.ex) + '</code></pre>' +
          (it.out ? '<div class="pout"><em>→ 결과</em><span>' + escapeHtml(it.out) + '</span></div>' : '') +
        '</div>').join('');
      if (g.foot) body += '<div class="pfoot">' + escapeHtml(g.foot) + '</div>';
      return '<div class="pac' + (open ? ' open' : '') + '" data-key="' + key + '">' +
        '<button class="pac-head" aria-expanded="' + open + '">' +
          '<span class="pg-emoji">' + (g.emoji || '') + '</span>' +
          '<b>' + escapeHtml(g.title) + '</b>' +
          '<span class="pchev">▾</span></button>' +
        '<div class="pac-body">' + body + '</div></div>';
    }).join('');

    const list = $('#steps');
    list.classList.add('pguide');
    list.innerHTML = html;

    /* 펼치면 다른 하나는 접힌다 (다시 누르면 접기) */
    $$('.pac-head', list).forEach(head => head.addEventListener('click', () => {
      const wrap = head.parentElement;
      const key = wrap.dataset.key;
      const willOpen = !wrap.classList.contains('open');
      $$('.pac', list).forEach(w => {
        w.classList.remove('open');
        const h = $('.pac-head', w);
        if (h) h.setAttribute('aria-expanded', 'false');
        state.guideOpen[w.dataset.key] = false;
      });
      if (willOpen) {
        wrap.classList.add('open');
        head.setAttribute('aria-expanded', 'true');
        state.guideOpen[key] = true;
      }
    }));

    const foot = $('#flow-foot');
    foot.innerHTML = '<button class="mini" id="guide-cheat-btn">📖 명령어 사전</button>';
    const cb = $('#guide-cheat-btn');
    if (cb) cb.addEventListener('click', openCheat);
  }

  function renderFlow() {
    const stage = currentStage();
    const tool = currentTool();
    if (stage.guide) { renderGuide(stage, tool); return; }
    $('#steps').classList.remove('pguide');
    $('#flow-title').textContent = '이렇게 만들어요';
    $('#flow-sub').textContent = tool ? tool.emoji + ' ' + tool.name : '';
    $('#flow-tip').textContent = tool ? tool.tip : '';

    const list = $('#steps');
    if (!tool || !tool.steps.length) {
      list.innerHTML = '<div class="step intro-step"><span class="dot">✦</span><div class="s-body">' +
        '<div class="s-text">' + escapeHtml(stage.intro || '') + '</div></div></div>';
    } else {
      list.innerHTML = flowStepsHtml(tool.steps);
      $$('.step', list).forEach(li => {
        const i = parseInt(li.dataset.i, 10);
        const st = tool.steps[i];
        if (!st) return;
        li.addEventListener('click', () => {
          if (tool.sectioned && st.section) { withEditor(() => Editor.scrollToSection(st.section)); return; }
          withEditor(() => {
            const r = Editor.focusStep(st);
            if (r && r.added) toast('💡 ' + r.line + '번 줄에 쉬운 설명 주석을 달았어요!', 'gold');
          });
        });
      });
    }

    const foot = $('#flow-foot');
    const solved = isToolSolved(tool);
    let html = '';
    if (tool && tool.steps.length) html += '<button class="mini" id="solve-btn">정답 채우기</button>';
    if (solved) html += '<button class="mini primary" id="next-btn">다음 단계 →</button>';
    html += '<button class="mini" id="flow-cheat-btn">📖 명령어 사전</button>';
    foot.innerHTML = html;

    const cb2 = $('#flow-cheat-btn');
    if (cb2) cb2.addEventListener('click', openCheat);
    const sb = $('#solve-btn');
    if (sb) sb.addEventListener('click', async () => {
      if (!(await askConfirm('이 예제의 정답 코드로 채울까요?\n지금 쓴 코드는 사라져요.', '정답 채우기'))) return;
      Editor.setValue(tool.solution);
      state.drafts[tool.id] = tool.solution;
      saveDraftsSoon();
      toast('정답 코드를 채웠어요. 실행해 보세요!', '');
    });
    const nb = $('#next-btn');
    if (nb) nb.addEventListener('click', goNextStage);
  }

  function isToolSolved(tool) {
    if (!tool) return false;
    if (tool.id === 's3-card') return !!state.progress.s3.done;
    for (const s of LESSONS) {
      const p = state.progress[s.id];
      if (p && p[tool.id]) return true;
    }
    return false;
  }

  const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* 인페이지 확인창 (브라우저 기본 confirm 대신) */
  function askConfirm(text, yesLabel) {
    return new Promise((resolve) => {
      const box = $('#ask');
      $('#ask-text').textContent = text;
      $('#ask-yes').textContent = yesLabel || '확인';
      box.classList.add('open');
      const done = (v) => {
        box.classList.remove('open');
        $('#ask-yes').removeEventListener('click', onYes);
        $('#ask-no').removeEventListener('click', onNo);
        box.removeEventListener('click', onBack);
        resolve(v);
      };
      const onYes = () => done(true);
      const onNo = () => done(false);
      const onBack = (e) => { if (e.target === box) done(false); };
      $('#ask-yes').addEventListener('click', onYes);
      $('#ask-no').addEventListener('click', onNo);
      box.addEventListener('click', onBack);
    });
  }

  /* 인페이지 입력창 (input() 대회) — 확인을 누르면 입력한 문자열을 돌려준다 */
  function askInput(prompt) {
    return new Promise((resolve) => {
      const box = $('#ask-input');
      const field = $('#ask-input-field');
      if (!box || !field) { resolve(window.prompt(prompt || '') || ''); return; }
      $('#ask-input-text').textContent = prompt || '값을 입력하세요';
      field.value = '';
      box.classList.add('open');
      setTimeout(() => field.focus(), 30);
      const done = (v) => {
        box.classList.remove('open');
        field.removeEventListener('keydown', onKey);
        $('#ask-input-yes').removeEventListener('click', onYes);
        $('#ask-input-no').removeEventListener('click', onNo);
        resolve(v);
      };
      const onYes = () => done(field.value);
      const onNo = () => done('');
      const onKey = (e) => {
        if (e.key === 'Enter') { e.preventDefault(); onYes(); }
        else if (e.key === 'Escape') { e.preventDefault(); onNo(); }
      };
      field.addEventListener('keydown', onKey);
      $('#ask-input-yes').addEventListener('click', onYes);
      $('#ask-input-no').addEventListener('click', onNo);
    });
  }
  window.askInput = askInput;

  /* ---------- 색상 팔레트 ---------- */
  /* 색상 코드는 에디터에 자동으로 넣지 않고 클립보드로만 복사한다 (학생이 직접 붙여넣기) */
  function copyText(text) {
    return new Promise((resolve) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => resolve(true)).catch(() => resolve(fallbackCopy(text)));
      } else {
        resolve(fallbackCopy(text));
      }
    });
  }
  function fallbackCopy(text) {
    try {
      const t = document.createElement('textarea');
      t.value = text;
      t.setAttribute('readonly', '');
      t.style.cssText = 'position:fixed;top:-1000px;left:-1000px;width:1px;height:1px;opacity:0';
      document.body.appendChild(t);
      t.select();
      t.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(t);
      return !!ok;
    } catch (e) { return false; }
  }

  function renderPalette() {
    const box = $('#palette-swatches');
    box.innerHTML = PALETTE.map(c =>
      '<button class="sw" title="' + c.n + '  ' + c.h + '" data-hex="' + c.h + '" style="background:' + c.h + '"></button>'
    ).join('');
    $$('.sw', box).forEach(b => b.addEventListener('click', async () => {
      const code = '"' + b.dataset.hex + '"';
      const ok = await copyText(code);
      $$('.sw', box).forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      setTimeout(() => b.classList.remove('on'), 1200);
      toast(ok ? '📋 ' + code + ' 복사했어요! 원하는 자리에 붙여넣기(Ctrl+V)'
               : '📋 복사가 안 됐어요. 코드를 직접 적어 주세요: ' + code,
            ok ? 'green' : 'gold');
    }));

    /* 커스텀 색상: 고르는 동안에는 미리보기(스와치·#hex)만 바꾼다.
       색을 드래그하면 input 이벤트가 쉬지 않고 발생하므로, 여기서 클립보드를 건드리면
       크롬 권한 팝업이 뜨고 토스트가 무더기로 쌓인다.
       복사와 알림은 📋 복사 버튼을 눌렀을 때 딱 한 번만. */
    const pick = $('#custom-color');
    const hexBox = $('#custom-hex');
    const copyBtn = $('#custom-copy');
    if (!pick || !hexBox || !copyBtn) return;
    const codeOf = () => '"' + pick.value + '"';
    const showHex = () => {
      hexBox.textContent = codeOf();
      hexBox.style.setProperty('--hex', pick.value);
    };
    showHex();
    pick.addEventListener('input', showHex);
    pick.addEventListener('change', showHex);
    let copying = false;
    copyBtn.addEventListener('click', async () => {
      if (copying) return;
      copying = true;
      const code = codeOf();
      const ok = await copyText(code);
      copying = false;
      toast(ok ? '📋 ' + code + ' 복사했어요! 붙여넣기(Ctrl+V)'
               : '복사가 안 됐어요. 직접 적어 주세요: ' + code,
            ok ? 'green' : 'gold');
    });
  }

  /* ---------- 탭/도구 선택 ---------- */
  function selectTab(tabId) {
    if (state.tabId === tabId) return;
    state.drafts[state.toolId] = Editor.getValue();
    saveDraftsSoon();
    state.tabId = tabId;
    const stage = stageOf(tabId);
    const toolId = state.toolByTab[tabId] || stage.tools[0].id;
    state.toolId = toolId;
    loadTool(toolOf(toolId));
    renderMission(); renderTabs(); renderTools(); renderFlow();
    updateStepMarks();
  }

  function selectTool(toolId) {
    if (state.toolId === toolId) return;
    state.drafts[state.toolId] = Editor.getValue();
    saveDraftsSoon();
    state.toolByTab[state.tabId] = toolId;
    state.toolId = toolId;
    loadTool(toolOf(toolId));
    renderTools(); renderFlow();
    updateStepMarks();
    if (isMobile()) setMTab('code');
  }

  function loadTool(tool) {
    if (!tool) return;
    const code = state.drafts[tool.id] !== undefined ? state.drafts[tool.id] : tool.code;
    Editor.setValue(code);
    $('#filechip').textContent = tool.file;
    state.lastEval = null;
    /* 예제를 바꾸면 실행창도 새로 */
    Runner.resetStage();
    Console.clear();
    Console.sys('📄 ' + tool.file + ' · [▶ 실행] 또는 Ctrl+Enter 로 실행');
  }

  function goNextStage() {
    const order = ['s1', 's2', 's3'];
    const i = order.indexOf(state.tabId);
    if (i >= 0 && i < order.length - 1) {
      selectTab(order[i + 1]);
      toast('다음 미션으로 이동!', '');
    } else {
      toast('마지막 단계예요. 명함을 PNG로 저장해 보세요!', 'gold');
      $('#btn-save').classList.add('pulse');
    }
  }

  /* ---------- 미션 판정 ---------- */
  function updateStepMarks(evalResult) {
    const tool = currentTool();
    if (!tool || !tool.steps.length) { state.lastEval = null; return; }
    const code = Editor.getValue();
    const results = evalResult || tool.steps.map(st => stepOk(tool, st, code));
    state.lastEval = results;
    $$('#steps .step').forEach(li => {
      const i = parseInt(li.dataset.i, 10);
      if (isNaN(i) || i >= results.length) return;
      li.classList.toggle('ok', !!results[i]);
      li.classList.toggle('ng', !results[i] && evalResult !== undefined);
      const mark = $('.s-mark', li);
      if (mark) mark.textContent = results[i] ? '✓' : (evalResult !== undefined ? '✗' : '');
    });
  }

  /* ---------- 실행 ---------- */
  async function runNow() {
    const tool = currentTool();
    const code = Editor.getValue();
    const blanks = blankCount(code);
    updateStepMarks();   // 빈칸/코드 상태 미리 반영

    if (!code.trim()) {
      Console.clear();
      Console.tip('에디터가 비어 있어요. print("Hello Python") 처럼 한 줄 써 보고 [▶ 실행]을 눌러 보세요.');
      Console.sys('   왼쪽 print() 예시의 [📋 복사]를 눌러 빈 에디터에 붙여넣기(Ctrl+V) 해도 돼요.');
      return;
    }

    if (blanks > 0) {
      Console.clear();
      Console.tip('아직 빈칸(____)이 ' + blanks + '개 남아 있어요. 왼쪽 "코드 흐름"을 보고 채운 뒤 실행해 보세요.');
      Console.sys('   빨간 표시가 있는 단계를 누르면 그 빈칸으로 이동해요.');
      toast('빈칸 ' + blanks + '개를 먼저 채워 주세요!', 'gold');
      updateStepMarks([]);   // 미채점 표시
      // 실패 표시
      const results = tool && tool.steps.length ? tool.steps.map(st => stepOk(tool, st, code)) : [];
      updateStepMarks(results);
      return;
    }

    $('#btn-run').disabled = true;
    $('#btn-run').innerHTML = '<span>⏳</span> 실행 중';
    if (isMobile()) setMTab('out');   // 그리는 과정을 바로 볼 수 있게 결과 창으로 먼저 이동
    const res = await Runner.run(code);
    $('#btn-run').disabled = false;
    $('#btn-run').innerHTML = '<span>▶</span> 실행';
    $('#btn-save').classList.remove('pulse');

    if (!res || res.skipped) return;
    if (isMobile()) setMTab('out');
    if (res.ok) {
      updateStepMarks();
      checkMission();
    } else {
      updateStepMarks();
    }
  }

  function checkMission() {
    const stage = currentStage();
    const tool = currentTool();
    if (!tool || !tool.steps.length || stage.stage === 0) return;
    const code = Editor.getValue();
    if (blankCount(code) > 0) return;
    const allOk = tool.steps.every(st => stepOk(tool, st, code));
    if (!allOk) {
      const fail = tool.steps.filter(st => !stepOk(tool, st, code)).length;
      Console.tip('거의 다 왔어요! 아직 ' + fail + '단계가 남았어요. 왼쪽 빨간 단계를 확인하세요.');
      return;
    }
    if (isToolSolved(tool)) {
      Console.ok('이미 클리어한 미션이에요. 다른 도구도 도전해 보세요!');
      return;
    }
    /* 클리어! */
    const alreadyCleared = isStageCleared(stage.id);
    if (stage.id === 's3') {
      state.progress.s3.done = true;
    } else {
      state.progress[stage.id] = state.progress[stage.id] || {};
      state.progress[stage.id][tool.id] = true;
    }
    saveProgress();
    renderMission(); renderTabs(); renderTools(); renderFlow(); updateStepMarks();

    if (stage.id === 's3') {
      Console.ok('🎉 최종 클리어! 나만의 명함 완성!');
      Console.tip('오른쪽 [🖼 PNG 저장]을 눌러 작품을 간직하세요.');
      confetti(90);
      toast('🎉 3단계 클리어! 나만의 명함 완성!', 'gold');
      $('#btn-save').classList.add('pulse');
    } else if (alreadyCleared) {
      Console.ok('✓ ' + tool.name + ' 완성! 다른 도구도 도전해 보세요.');
      toast(tool.emoji + ' ' + tool.name + ' 완성!', 'green');
    } else {
      Console.ok('🎉 ' + stage.stage + '단계 미션 클리어!');
      confetti(60);
      toast('🎉 ' + stage.stage + '단계 클리어! 축하해요!', 'green');
    }
  }

  /* ---------- 토스트 · 컨페티 ---------- */
  let toastEl = null;
  let toastTimer = 0;
  function toast(msg, cls) {
    const w = $('#toast-wrap');
    if (!w) return;
    /* 토스트는 화면에 항상 하나만: 새 알림이 오면 기존 것을 바로 치우고 교체한다 */
    if (toastEl) { clearTimeout(toastTimer); toastEl.remove(); toastEl = null; }
    const el = document.createElement('div');
    el.className = 'toast ' + (cls || '');
    el.textContent = msg;
    w.appendChild(el);
    toastEl = el;
    toastTimer = setTimeout(() => {
      if (toastEl === el) toastEl = null;
      el.remove();
    }, 3000);
  }

  function confetti(n) {
    const box = $('#confetti');
    const colors = ['#6c5ce7', '#4dabf7', '#ffd43b', '#69db7c', '#ff6b6b', '#da77f2'];
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = (1.2 + Math.random() * 1.4) + 's';
      p.style.animationDelay = (Math.random() * 0.35) + 's';
      p.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
      p.style.borderRadius = Math.random() > 0.6 ? '50%' : '2px';
      box.appendChild(p);
      setTimeout(() => p.remove(), 3000);
    }
  }

  /* ---------- 화면 배율 ---------- */
  function fitStage() {
    const stage = $('#stage');
    const fit = $('#stage-fit');
    const outer = $('.stage-outer');
    if (!stage || !fit || !outer) return;
    const avail = outer.clientWidth - (isMobile() ? 16 : 24);
    if (avail < 60) return;
    const s = Math.min(avail / 760, 1);
    stage.style.transform = 'scale(' + s + ')';
    const grid = document.getElementById('grid');
    if (grid) grid.style.transform = 'scale(' + s + ')';
    fit.style.width = (760 * s) + 'px';
    fit.style.height = (560 * s) + 'px';
  }

  function setFont(delta) {
    state.font = Math.min(22, Math.max(11, state.font + delta));
    const lh = Math.round(state.font * 1.7);   // 정수 px 줄간격 → 두 레이어가 1px 도 안 어긋나게
    $$('.code-area pre, .code-area textarea').forEach(el => {
      el.style.fontSize = state.font + 'px';
      el.style.lineHeight = lh + 'px';
    });
    $('#gutter').style.fontSize = state.font + 'px';
    $('#gutter').style.lineHeight = lh + 'px';
    if (window.Editor) Editor.render();   // 크기가 바뀌면 강조·줄번호 위치를 다시 맞춘다
    try { localStorage.setItem('ptl_font', state.font); } catch (e) { }
  }

  /* ---------- 3분할 너비 조절 (드래그) ---------- */
  const LAYOUT_KEY = 'ptl_layout_v1';
  const LEFT_BASE = 340;          // 글자 배율 1.0 기준 너비
  const LEFT_MIN = 270, LEFT_MAX = 620;
  const RIGHT_MIN = 300, RIGHT_MAX = 660;
  const MID_MIN = 320;

  function mainEl() { return document.querySelector('main'); }
  function layoutNow() {
    const m = mainEl();
    if (!m) return null;
    const cs = getComputedStyle(m);
    return { left: parseFloat(cs.getPropertyValue('--left-w')) || LEFT_BASE,
             right: parseFloat(cs.getPropertyValue('--right-w')) || 380 };
  }

  function applyLayout(left, right, silent) {
    const m = mainEl();
    if (!m) return;
    const total = m.clientWidth - 24 - 20;              // padding 12*2 + 리사이저 10*2
    right = Math.min(Math.max(right, RIGHT_MIN), RIGHT_MAX);
    left = Math.min(Math.max(left, LEFT_MIN), LEFT_MAX);
    /* 가운데(에디터)가 너무 좁아지지 않게 */
    if (left + right > total - MID_MIN) {
      const over = left + right - (total - MID_MIN);
      right = Math.max(RIGHT_MIN, right - over);
      left = Math.max(LEFT_MIN, total - MID_MIN - right);
    }
    m.style.setProperty('--left-w', Math.round(left) + 'px');
    m.style.setProperty('--right-w', Math.round(right) + 'px');
    /* 패널 너비에 비례해 왼쪽 글자 크기 (340px = 1.0) */
    const fs = Math.min(1.55, Math.max(0.86, left / LEFT_BASE));
    m.style.setProperty('--left-fs', fs.toFixed(3));
    if (!silent) {
      if (window.requestAnimationFrame) requestAnimationFrame(fitStage);
      if (window.Editor) Editor.render();
    }
  }

  function saveLayout() {
    const l = layoutNow();
    if (l) { try { localStorage.setItem(LAYOUT_KEY, JSON.stringify(l)); } catch (e) { } }
  }

  function loadLayout() {
    try {
      const raw = localStorage.getItem(LAYOUT_KEY);
      if (!raw) return null;
      const l = JSON.parse(raw);
      if (l && l.left && l.right) return l;
    } catch (e) { }
    return null;
  }

  function initResizers() {
    const m = mainEl();
    if (!m) return;
    const saved = loadLayout();
    if (saved) applyLayout(saved.left, saved.right, true);

    $$('.resizer').forEach(rz => {
      let drag = null;
      rz.addEventListener('pointerdown', (e) => {
        if (window.matchMedia('(max-width: 900px)').matches) return;
        e.preventDefault();
        const cur = layoutNow();
        drag = { side: rz.dataset.side, x: e.clientX, left: cur.left, right: cur.right };
        rz.classList.add('dragging');
        document.body.classList.add('resizing');
        try { rz.setPointerCapture(e.pointerId); } catch (err) { }
      });
      rz.addEventListener('pointermove', (e) => {
        if (!drag) return;
        const dx = e.clientX - drag.x;
        if (drag.side === 'left') applyLayout(drag.left + dx, drag.right);
        else applyLayout(drag.left, drag.right - dx);
      });
      const end = () => {
        if (!drag) return;
        drag = null;
        rz.classList.remove('dragging');
        document.body.classList.remove('resizing');
        saveLayout();
        fitStage();
      };
      rz.addEventListener('pointerup', end);
      rz.addEventListener('pointercancel', end);
      rz.addEventListener('lostpointercapture', end);

      /* 더블클릭하면 기본 비율로 */
      rz.addEventListener('dblclick', () => {
        applyLayout(LEFT_BASE, 380);
        saveLayout();
      });
    });

    window.addEventListener('resize', () => {
      const l = layoutNow();
      if (l) applyLayout(l.left, l.right, true);
    });
  }

  /* ---------- 모눈종이 배경 (켜고 끄기) ---------- */
  function drawGrid() {
    const cv = document.getElementById('grid');
    if (!cv) return;
    const W = 760, H = 560, S = 2;              // 2배로 그려서 또렷하게
    const ctx = cv.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.scale(S, S);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, W, H);

    const cx = W / 2, cy = H / 2, step = 20, major = 100;

    /* 20px 보조선 */
    ctx.strokeStyle = 'rgba(91,91,214,.10)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= W; x += step) {
      if ((x - cx) % major === 0) continue;
      ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, H);
    }
    for (let y = 0; y <= H; y += step) {
      if ((y - cy) % major === 0) continue;
      ctx.moveTo(0, y + .5); ctx.lineTo(W, y + .5);
    }
    ctx.stroke();

    /* 100px 기준선 */
    ctx.strokeStyle = 'rgba(91,91,214,.22)';
    ctx.beginPath();
    for (let x = 0; x <= W; x += major) {
      if (x === cx) continue;
      ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, H);
    }
    for (let y = 0; y <= H; y += major) {
      if (y === cy) continue;
      ctx.moveTo(0, y + .5); ctx.lineTo(W, y + .5);
    }
    ctx.stroke();

    /* X축 · Y축 */
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = 'rgba(240,62,62,.40)';
    ctx.beginPath(); ctx.moveTo(0, cy + .5); ctx.lineTo(W, cy + .5); ctx.stroke();
    ctx.strokeStyle = 'rgba(38,110,200,.40)';
    ctx.beginPath(); ctx.moveTo(cx + .5, 0); ctx.lineTo(cx + .5, H); ctx.stroke();

    /* 좌표 눈금 (가운데가 0,0) */
    ctx.font = '600 10px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = '#93a0b4';
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (let k = -300; k <= 300; k += 100) {
      if (!k) continue;
      const x = cx + k;
      if (x < 16 || x > W - 16) continue;
      ctx.fillText(String(k), x, cy + 4);
    }
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (let k = -200; k <= 200; k += 100) {
      if (!k) continue;
      const y = cy - k;
      if (y < 14 || y > H - 14) continue;
      ctx.fillText(String(k), cx - 5, y);
    }

    /* 원점 0 (0, 0) */
    ctx.fillStyle = '#5b5bd6';
    ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fill();
    ctx.font = '800 10px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText('(0, 0)', cx + 7, cy + 5);
  }

  function setGrid(on, silent) {
    const cv = document.getElementById('grid');
    if (!cv) return;
    cv.hidden = !on;
    if (on) drawGrid();
    document.body.classList.toggle('grid-on', !!on);
    const b = document.getElementById('btn-grid');
    if (b) {
      b.classList.toggle('on', !!on);
      b.title = on ? '모눈종이 끄기 (흰 배경)' : '모눈종이 켜기 (격자·좌표)';
    }
    if (!silent) { try { localStorage.setItem('ptl_grid', on ? '1' : '0'); } catch (e) { } }
  }

  /* ---------- 실행창 마우스 좌표 표시 ---------- */
  function initXyBadge() {
    const stage = document.getElementById('stage');
    const badge = document.getElementById('xy-badge');
    if (!stage || !badge) return;
    let raf = null, last = null;
    const update = () => {
      raf = null;
      if (!last) return;
      const r = stage.getBoundingClientRect();
      if (!r.width) return;
      const sc = r.width / 760;                       // 캔버스 축소/확대 배율 반영
      const px = (last.clientX - r.left) / sc;
      const py = (last.clientY - r.top) / sc;
      if (px < 0 || px > 760 || py < 0 || py > 560) { badge.hidden = true; return; }
      const x = Math.round(px - 380);                 // 가운데 = (0, 0)
      const y = Math.round(280 - py);                 // 위가 +y
      badge.textContent = '(' + x + ', ' + y + ')';
      badge.hidden = false;
    };
    stage.addEventListener('pointermove', (e) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(update);
    });
    ['pointerleave', 'pointercancel'].forEach(ev => stage.addEventListener(ev, () => {
      last = null;
      badge.hidden = true;
    }));
  }

  /* ---------- 시작 ---------- */
  function boot() {
    Editor.init();
    Runner.init();
    Runner.onStateChange = (running) => {
      $('#btn-stop').disabled = !running;
    };
    $('#btn-stop').disabled = true;

    loadProgress();
    loadDrafts();
    initResizers();
    initXyBadge();
    renderMission(); renderTabs(); renderTools(); renderFlow(); renderPalette();
    loadTool(currentTool());
    fitStage();
    if (isMobile()) setMTab('tools');
    else document.body.classList.remove('mtab-tools', 'mtab-code', 'mtab-out');
    document.querySelectorAll('.mtab').forEach(b => b.addEventListener('click', () => {
      setMTab(b.dataset.mtab);
      if (b.dataset.mtab === 'out') fitStage();
    }));
    $('#fab-run').addEventListener('click', runNow);
    window.addEventListener('resize', () => { fitStage(); });
    window.addEventListener('orientationchange', () => setTimeout(fitStage, 250));

    try {
      const f = parseInt(localStorage.getItem('ptl_font') || '14', 10);
      if (f >= 11 && f <= 22) { state.font = f - 1; setFont(1); }
    } catch (e) { }

    /* 버튼들 */
    $('#btn-run').addEventListener('click', runNow);
    $('#btn-stop').addEventListener('click', () => Runner.stop());
    $('#btn-reset-progress').addEventListener('click', async () => {
      if (!(await askConfirm('미션을 처음부터 새로 시작할까요?\n진행도와 작성한 코드가 모두 지워져요.', '🔄 새로 시작'))) return;
      state.progress = { s1: {}, s2: {}, s3: { done: false } };
      state.drafts = {};
      state.toolByTab = { free: 'free-empty', s1: 's1-circle', s2: 's2-flower', s3: 's3-card' };
      try {
        localStorage.removeItem(STORE_KEY);
        localStorage.removeItem(DRAFT_KEY);
      } catch (e) { }
      state.tabId = 'free';
      state.toolId = 'free-empty';
      loadTool(toolOf('free-empty'));
      Runner.resetStage();
      Console.clear();
      Console.sys('🔄 미션을 새로 시작해요! 왼쪽에서 미션을 골라 보세요.');
      renderMission(); renderTabs(); renderTools(); renderFlow();
      updateStepMarks();
      toast('진행도와 코드를 새로 시작해요!', 'green');
    });
    /* 🧹 에디터 전체 지우기 — 템플릿 복원(↺)과 달리 완전히 빈 종이로 */
    $('#btn-clear-all').addEventListener('click', async () => {
      if (!(await askConfirm('에디터의 코드를 전부 지울까요?\n처음부터 다시 쓸 수 있어요.', '🧹 전체 지우기'))) return;
      Editor.setValue('');
      state.drafts[state.toolId] = '';
      saveDraftsSoon();
      Runner.resetStage();
      Console.clear();
      Console.sys('🧹 에디터를 비었어요. 빈 종이에 새로 써 보세요!');
      updateStepMarks();
      toast('에디터를 전부 지웠어요', '');
    });
    $('#btn-reset').addEventListener('click', async () => {
      const tool = currentTool();
      if (!tool) return;
      if (!(await askConfirm('이 예제의 처음 코드로 되돌릴까요?', '되돌리기'))) return;
      state.drafts[tool.id] = tool.code;
      Editor.setValue(tool.code);
      saveDraftsSoon();
      Console.clear();
      Runner.resetStage();
      updateStepMarks();
      toast('처음 코드로 되돌렸어요', '');
    });
    $('#btn-font-dec').addEventListener('click', () => setFont(-1));
    $('#btn-font-inc').addEventListener('click', () => setFont(1));
    $('#btn-save').addEventListener('click', () => {
      const tool = currentTool();
      const base = (tool ? tool.name : 'turtle').replace(/\s+/g, '');
      const ok = Runner.savePng('터틀작품_' + base + '.png');
      if (ok) toast('PNG로 저장했어요! 다운로드 폴더를 확인하세요', 'green');
    });
    $('#btn-clear-stage').addEventListener('click', () => {
      Runner.resetStage();
      Console.clear();
      Console.sys('그림을 지웠어요. 다시 실행하면 새로 그려져요.');
    });
    $('#btn-grid').addEventListener('click', () => setGrid(document.getElementById('grid').hidden));
    let gridOn = false;
    try { gridOn = localStorage.getItem('ptl_grid') === '1'; } catch (e) { }
    setGrid(gridOn, true);
    $('#btn-cheat').addEventListener('click', openCheat);
    $('#cheat-close').addEventListener('click', () => $('#modal').classList.remove('open'));
    $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') $('#modal').classList.remove('open'); });

    /* 단축키 */
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runNow(); }
    });

    /* 에디터 입력 → 임시저장 + 빈칸 표시 */
    document.getElementById('code').addEventListener('input', () => {
      if (currentTool()) state.drafts[currentTool().id] = Editor.getValue();
      saveDraftsSoon();
    });

    /* 시작 안내 */
    Console.clear();
    Console.sys('🐢 파이썬 터틀 스튜디오에 온 걸 환영해요!');
    Console.sys('왼쪽에서 단계를 고르고, 가운데 빈칸을 채운 뒤 [▶ 실행]을 눌러 보세요.');
  }

  /* ---------- 명령어 사전 모달 ---------- */
  let cheatCopy = {};

  function openCheat() {
    const body = $('#cheat-body');
    cheatCopy = {};
    let nav = '', panes = '';

    CHEATSHEET.forEach((cat, ci) => {
      nav += '<button class="cnav' + (ci === 0 ? ' active' : '') + '" data-cat="' + ci + '">' +
        '<span class="cnav-emoji">' + cat.emoji + '</span><span>' + escapeHtml(cat.name) + '</span></button>';
      let cards = '';
      (cat.items || []).forEach((it, ii) => {
        const id = 'c' + ci + '-' + ii;
        const code = it.ex || it.c || '';
        cheatCopy[id] = code;
        const tall = code.split('\n').length > 8;
        cards += '<div class="ccard">' +
          '<div class="ccard-head"><b>' + escapeHtml(it.t) + '</b>' +
            '<button class="ccopy" data-copy="' + id + '">📋 코드 복사</button></div>' +
          (it.d ? '<p class="ccard-desc">' + escapeHtml(it.d) + '</p>' : '') +
          '<pre class="ccode' + (tall ? ' tall' : '') + '"><code>' + escapeHtml(code) + '</code></pre>' +
          '</div>';
      });
      panes += '<div class="cpane' + (ci === 0 ? ' active' : '') + '" data-pane="' + ci + '">' + cards + '</div>';
    });

    body.innerHTML = '<div class="cheat-nav">' + nav + '</div><div class="cheat-main">' + panes + '</div>';

    /* 왼쪽 카테고리 → 오른쪽 설명 바꾸기 */
    $$('.cnav', body).forEach(b => b.addEventListener('click', () => {
      $$('.cnav', body).forEach(x => x.classList.toggle('active', x === b));
      $$('.cpane', body).forEach(p => p.classList.toggle('active', p.dataset.pane === b.dataset.cat));
      const main = $('.cheat-main', body);
      if (main) main.scrollTop = 0;
      if (isMobile()) b.scrollIntoView({ block: 'nearest', inline: 'center' });
    }));

    /* 코드 복사 → 토스트 */
    $$('.ccopy', body).forEach(b => b.addEventListener('click', async () => {
      const code = cheatCopy[b.dataset.copy] || '';
      const ok = await copyText(code);
      toast(ok ? '📋 코드를 복사했어요! 빈 종이에 붙여넣기(Ctrl+V)' : '📋 복사가 안 됐어요. 코드를 직접 적어 주세요.',
            ok ? 'green' : 'gold');
      b.classList.add('ok');
      b.textContent = ok ? '✓ 복사됨' : '복사 실패';
      setTimeout(() => { b.classList.remove('ok'); b.textContent = '📋 코드 복사'; }, 1400);
    }));

    $('#modal').classList.add('open');
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
