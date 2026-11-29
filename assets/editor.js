/* ===== 코드 에디터: 줄번호 · 문법 강조 · 자동 들여쓰기 ===== */
(function () {
  const KEYWORDS = /^(import|from|as|for|in|if|elif|else|while|def|return|True|False|None|and|or|not|break|continue|pass|class|try|except|finally|with|lambda|global|print|range|len|input|str|int|float|list|dict)$/;

  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function paintPlain(text) {
    if (!text) return '';
    let out = '';
    let last = 0;
    const re = /(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
    let m;
    while ((m = re.exec(text))) {
      out += esc(text.slice(last, m.index));
      if (m[1]) {
        out += '<span class="tok-num">' + esc(m[1]) + '</span>';
      } else {
        const word = m[2];
        const after = /^\s*\(/.test(text.slice(m.index + word.length));
        if (KEYWORDS.test(word)) {
          out += '<span class="tok-kw">' + esc(word) + '</span>';
        } else if (after) {
          out += '<span class="tok-fn">' + esc(word) + '</span>';
        } else {
          out += esc(word);
        }
      }
      last = m.index + m[0].length;
    }
    out += esc(text.slice(last));
    return out;
  }

  function highlightLine(line) {
    let out = '', i = 0;
    while (i < line.length) {
      const ch = line[i];
      if (ch === '#') {
        out += '<span class="tok-com">' + esc(line.slice(i)) + '</span>';
        return out;
      }
      if (ch === '"' || ch === "'") {
        let j = i + 1;
        while (j < line.length) {
          if (line[j] === '\\') { j += 2; continue; }
          if (line[j] === ch) { j++; break; }
          j++;
        }
        out += '<span class="tok-str">' + esc(line.slice(i, j)) + '</span>';
        i = j;
        continue;
      }
      let j = i;
      while (j < line.length && line[j] !== '#' && line[j] !== '"' && line[j] !== "'") j++;
      out += paintPlain(line.slice(i, j));
      i = j;
    }
    return out;
  }

  const Editor = {
    ta: null,             // 실제 입력/삭제를 담당하는 textarea (네이티브 편집 그대로)
    hl: null,             // 문법 강조가 그려지는 <pre> — 이것이 스크롤 컨테이너
    hlCode: null,         // <pre> 안에서 실제 글자가 칠해지는 <code>
    gutter: null,
    lineLabel: null,
    blankLabel: null,
    composing: false,     // 한글 IME 조합 중인가
    painted: null,        // 화면에 그려 둔 값 (textarea.value 와 항상 같아야 함)

    init() {
      this.ta = document.getElementById('code');
      this.hl = document.getElementById('hl');
      this.hlCode = document.getElementById('hl-code');
      this.gutter = document.getElementById('gutter');
      this.lineLabel = document.getElementById('cursor-pos');
      this.blankLabel = document.getElementById('blank-count');

      /* 값이 바뀌면 다시 그린다. 단, 한글 조합 중에는 건드리지 않는다. */
      this.ta.addEventListener('input', () => {
        if (this.composing) return;        // 조합이 끝나면 compositionend 에서 한 번에 그린다
        this.render();
      });
      this.ta.addEventListener('scroll', () => this.syncScroll());
      this.ta.addEventListener('keydown', (e) => this.onKey(e));

      /* 한글/중국어/일본어 IME 조합 시작·끝 */
      this.ta.addEventListener('compositionstart', () => { this.composing = true; });
      this.ta.addEventListener('compositionend', () => { this.composing = false; this.render(); });

      /* 어떤 경로로든 화면이 값과 어긋나면 즉시 되돌린다 (남는 글자 방지) */
      ['keyup', 'click', 'mouseup', 'focus'].forEach(ev =>
        this.ta.addEventListener(ev, () => { this.updateCursor(); this.verify(); }));
      document.addEventListener('selectionchange', () => {
        if (document.activeElement === this.ta) this.verify();
      });
      window.addEventListener('resize', () => this.render());

      this.render();
    },

    /* textarea 값과 그려 둔 화면이 다르면 다시 그린다 */
    verify() {
      if (this.composing) return;
      if (this.ta.value !== this.painted) this.render();
      else this.syncScroll();
    },

    getValue() { return this.ta.value; },

    setValue(text, keepCursor) {
      const pos = keepCursor ? this.ta.selectionStart : 0;
      this.ta.value = text;
      this.render();
      if (keepCursor) this.ta.setSelectionRange(pos, pos);
      else this.ta.setSelectionRange(0, 0);
      this.syncScroll();
      this.updateCursor();
    },

    render() {
      const src = this.ta.value;
      const lines = src.split('\n');
      this.hlCode.innerHTML = lines.map(highlightLine).join('\n') + '\n';
      this.painted = src;
      const cur = this.currentLine();
      let g = '';
      for (let i = 0; i < lines.length; i++) {
        g += '<div' + (i === cur ? ' class="cur"' : '') + '>' + (i + 1) + '</div>';
      }
      this.gutter.innerHTML = g;
      this.syncScroll();
      this.updateCursor();
      this.updateBlank();
    },

    currentLine() {
      const upto = this.ta.value.slice(0, this.ta.selectionStart);
      return upto.split('\n').length - 1;
    },

    updateCursor() {
      const upto = this.ta.value.slice(0, this.ta.selectionStart);
      const lineNo = upto.split('\n').length;
      const col = upto.length - upto.lastIndexOf('\n');
      if (this.lineLabel) this.lineLabel.textContent = '줄 ' + lineNo + ' · 칸 ' + col;
      const cur = lineNo - 1;
      [...this.gutter.children].forEach((d, i) => d.classList.toggle('cur', i === cur));
    },

    updateBlank() {
      if (!this.blankLabel) return;
      const n = (this.ta.value.match(/____/g) || []).length;
      this.blankLabel.textContent = n ? '빈칸 ' + n + '개 남음' : '';
      this.blankLabel.classList.toggle('blank-warn', n > 0);
    },

    /* 강조 레이어와 줄번호를 textarea 스크롤에 정확히 붙인다 */
    syncScroll() {
      const top = this.ta.scrollTop, left = this.ta.scrollLeft;
      if (this.hl) { this.hl.scrollTop = top; this.hl.scrollLeft = left; }
      if (this.gutter) this.gutter.scrollTop = top;
    },

    lineHeight() {
      const lh = parseFloat(getComputedStyle(this.ta).lineHeight);
      return isFinite(lh) && lh > 0 ? lh : 24;
    },

    insert(text, selectFrom) {
      this.ta.focus();
      const ok = document.execCommand && document.execCommand('insertText', false, text);
      if (!ok) {
        const s = this.ta.selectionStart, e = this.ta.selectionEnd, v = this.ta.value;
        this.ta.value = v.slice(0, s) + text + v.slice(e);
        this.ta.setSelectionRange(s + text.length, s + text.length);
      }
      if (typeof selectFrom === 'number') {
        const end = this.ta.selectionStart;
        this.ta.setSelectionRange(end - selectFrom, end);
      }
      this.render();
    },

    insertColor(hex) {
      this.insert('"' + hex + '"');
    },

    /* 빈칸(____) n번째를 선택해서 바로 입력할 수 있게 */
    focusBlank(n) {
      const src = this.ta.value;
      let idx = -1;
      for (let k = 0; k <= n; k++) {
        idx = src.indexOf('____', idx + 1);
        if (idx < 0) break;
      }
      if (idx < 0) return false;
      this.ta.focus();
      this.ta.setSelectionRange(idx, idx + 4);
      this.scrollToLine(src.slice(0, idx).split('\n').length - 1);
      this.render();
      return true;
    },

    scrollToLine(line) {
      const lh = this.lineHeight();
      this.ta.scrollTop = Math.max(0, line * lh - this.ta.clientHeight / 3);
      this.syncScroll();
    },

    /* "# ══════ 3단계" 같은 표시 위치로 이동 */
    scrollToSection(n) {
      const src = this.ta.value;
      const idx = src.search(new RegExp('═+\\s*' + n + '단계'));
      if (idx < 0) return;
      const line = src.slice(0, idx).split('\n').length - 1;
      this.scrollToLine(Math.max(0, line - 1));
      this.updateCursor();
    },

    onKey(e) {
      /* 한글 IME 조합 중에는 절대 개입하지 않는다 (조합 확정/취소를 방해하면 글자가 남는다) */
      if (e.isComposing || e.keyCode === 229) return;

      if (e.key === 'Tab') {
        e.preventDefault();
        this.insert('    ');
        return;
      }
      if (e.key === 'Enter') {
        /* Ctrl/Cmd+Enter 는 실행 단축키 — 여기서 줄을 넣지 않는다 */
        if (e.ctrlKey || e.metaKey) return;
        e.preventDefault();
        const v = this.ta.value;
        const s = this.ta.selectionStart;
        const lineStart = v.lastIndexOf('\n', s - 1) + 1;
        const line = v.slice(lineStart, s);
        let indent = (line.match(/^[ \t]*/) || [''])[0];
        if (/:\s*$/.test(line)) indent += '    ';
        this.insert('\n' + indent);
        return;
      }
    }
  };

  window.Editor = Editor;
})();
