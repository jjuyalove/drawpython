/* ===== 실행 엔진 (Skulpt) + 콘솔 + PNG 저장 ===== */
(function () {
  const STAGE_W = 760;
  const STAGE_H = 560;
  const DEFAULT_LIMIT = 9000;      // 일반 코드 (무한 반복 등) 기준
  const TURTLE_LIMIT = 30000;       // 그림은 speed 에 따라 실제로 그리므로 시간이 더 걸린다

  const Console = {
    el: null,
    init() { this.el = document.getElementById('console'); },
    clear() { if (this.el) this.el.innerHTML = ''; },
    line(text, cls) {
      if (!this.el) return;
      const s = document.createElement('span');
      s.className = 'ln ' + (cls || '');
      s.textContent = text;
      this.el.appendChild(s);
      this.el.scrollTop = this.el.scrollHeight;
    },
    write(text) {
      if (!this.el) return;
      const parts = String(text).split('\n');
      parts.forEach((p, i) => {
        if (i === parts.length - 1 && p === '') return;
        this.line(p);
      });
    },
    tip(text) { this.line('💡 ' + text, 'tip'); },
    error(text) { this.line('✗ ' + text, 'err'); },
    ok(text) { this.line('✓ ' + text, 'ok'); },
    sys(text) { this.line(text, 'sys'); }
  };

  const FRIENDLY = {
    IndentationError: '들여쓰기가 맞지 않아요. 콜론(:) 다음 줄부터 4칸 띄어 쓰면 돼요.',
    TabError: '들여쓰기 칸 수가 줄마다 달라요. 모두 4칸으로 맞춰 보세요.',
    SyntaxError: '문법이 조금 어긋났어요. 괄호 ( ) · 따옴표 " " · 콜론 : 의 짝을 확인해 보세요.',
    NameError: '없는 이름을 불렀어요. 오타이거나 따옴표를 빼먹었을 수 있어요.',
    TypeError: '값의 종류가 맞지 않아요. 숫자 자리에 글자를 넣지 않았는지 확인!',
    AttributeError: '거북이에게 없는 명령이에요. t.circle(50) 처럼 이름을 다시 확인해 보세요.',
    ValueError: '값이 올바르지 않아요. 색은 "tomato" 나 "#ff6b6b" 처럼 써 주세요.',
    ZeroDivisionError: '0으로 나눌 수 없어요.',
    TimeLimitError: '코드가 너무 오래 걸려서 멈췄어요. 반복이 끝나지 않는지 확인하고, 그림이라면 t.speed(8) 처럼 속도를 올려 보세요.',
    RecursionError: '너무 많이 되불렀어요(무한 반복).'
  };

  const Runner = {
    ready: false,
    running: false,
    userStopped: false,
    onStateChange: null,

    init() {
      Console.init();
      try {
        Sk.configure({
          output: (t) => Console.write(t),
          read: (f) => {
            if (!Sk.builtinFiles || !Sk.builtinFiles.files[f]) {
              throw new Error('File not found: ' + f);
            }
            return Sk.builtinFiles.files[f];
          },
          __future__: Sk.python3,
          execLimit: DEFAULT_LIMIT,
          yieldLimit: 4000,
          /* input() → 화면 안 입력창(#ask-input)으로 값을 받는다 (비동기 Suspension 지원) */
          inputfun: (prompt) => (window.askInput
            ? window.askInput(prompt || '값을 입력하세요')
            : Promise.resolve('')),
          inputfunTakesPrompt: true,
          killableWhile: true,
          killableFor: true
        });
        this.ready = true;
      } catch (e) {
        Console.error('파이썬 엔진을 준비하지 못했어요: ' + e.message);
      }
    },

    stageSize() { return { w: STAGE_W, h: STAGE_H }; },

    /* 매 실행마다 거북이·그림을 처음 상태로 */
    resetStage() {
      const el = document.getElementById('stage');
      if (!el) return;
      el.innerHTML = '';
      try { delete el.turtleInstance; } catch (e) { }
      try {
        if (window.Sk && Sk.sysmodules && Sk.sysmodules.mp$ass_subscript && Sk.builtin) {
          Sk.sysmodules.mp$ass_subscript(new Sk.builtin.str('turtle'), undefined);
        }
      } catch (e) { /* 모듈 캐시를 못 지워도 그림은 새로 그려짐 */ }
      this.setHint(true);
    },

    setHint(show) {
      const h = document.getElementById('stage-hint');
      if (h) h.classList.toggle('hide', !show);
    },

    async run(code) {
      if (this.running) return { ok: false, skipped: true };
      if (!this.ready) { Console.error('파이썬 엔진이 아직 준비되지 않았어요.'); return { ok: false }; }

      this.running = true;
      this.userStopped = false;
      this.emit();
      Console.clear();
      this.resetStage();
      this.setHint(false);   // 그리기 시작하면 '코드를 채우고 실행' 안내는 숨긴다
      /* animate: true → 코드의 t.speed(1~10) 대로 거북이가 움직이며 그린다. speed(0)이면 즉시 */
      Sk.TurtleGraphics = { target: 'stage', width: STAGE_W, height: STAGE_H, animate: true };
      const limit = /turtle|forward|circle|speed|goto|write/i.test(code) ? TURTLE_LIMIT : DEFAULT_LIMIT;
      Sk.execLimit = limit;
      Sk.execStart = new Date();

      const started = performance.now();
      let result = { ok: true };

      /* 정지는 애니메이션 프레임을 직접 끊어야 즉시 먹는다 (그리는 중에는 execLimit 이 안 걸림) */
      let stopNow = null;
      const stopPromise = new Promise(res => { stopNow = res; });
      this._stopRun = () => {
        try { Sk.execLimit = 1; } catch (e) { }
        try { if (Sk.TurtleGraphics && typeof Sk.TurtleGraphics.stop === 'function') Sk.TurtleGraphics.stop(); } catch (e) { }
        stopNow('stop');
      };

      const skPromise = Sk.misceval.asyncToPromise(() =>
        Sk.importMainWithBody('<stdin>', false, code, true)
      ).then(() => 'done', (err) => { result = { ok: false, err: err }; return 'error'; });

      const outcome = await Promise.race([skPromise, stopPromise]);
      const ms = Math.round(performance.now() - started);
      this.running = false;
      this._stopRun = null;
      Sk.execLimit = DEFAULT_LIMIT;
      this.emit();

      if (outcome === 'stop') {
        this.userStopped = true;
        Console.line('⏹ 실행을 멈췄어요. 코드를 고쳐서 다시 실행해 보세요.', 'tip');
        return { ok: false, stopped: true };
      }
      if (outcome === 'error') {
        this.reportError(result.err, code);
        return result;
      }
      this.setHint(false);
      Console.ok('실행 완료 (' + ms + 'ms)');
      return result;
    },

    stop() {
      this.userStopped = true;
      if (this._stopRun) { this._stopRun(); return; }
      try { Sk.execLimit = 1; } catch (e) { }
    },

    reportError(err, code) {
      const name = (err && err.tp$name) || 'Error';
      let raw = '';
      try { raw = String(err); } catch (e) { raw = (err && err.message) || ''; }

      let lineNo = null;
      const m = raw.match(/line\s+(\d+)/);
      if (m) lineNo = parseInt(m[1], 10);

      Console.error(name + (lineNo ? ' (줄 ' + lineNo + ')' : ''));
      if (lineNo && code) {
        const src = code.split('\n')[lineNo - 1];
        if (src && src.trim()) Console.line('   ' + src.trim(), 'err');
      }
      let msg = FRIENDLY[name] || '코드를 한 번 더 살펴보세요. (아래 원문 메시지 참고)';
      if (name === 'NameError' && /____/.test(raw + code)) {
        msg = '빈칸(____)을 아직 채우지 않았어요! 왼쪽 코드 흐름을 보고 채워 보세요.';
      }
      Console.tip(msg);
      const brief = raw.split('\n').filter(l => l.trim()).slice(-1)[0];
      if (brief && !brief.includes('File "')) Console.sys('   ' + brief.slice(0, 200));
    },

    emit() { if (this.onStateChange) this.onStateChange(this.running); },

    /* 그림을 PNG 파일로 저장 */
    savePng(filename) {
      const stage = document.getElementById('stage');
      if (!stage) return false;
      const out = document.createElement('canvas');
      out.width = STAGE_W; out.height = STAGE_H;
      const ctx = out.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, STAGE_W, STAGE_H);
      const canvases = stage.querySelectorAll('canvas');
      canvases.forEach(c => { try { ctx.drawImage(c, 0, 0, STAGE_W, STAGE_H); } catch (e) { } });
      const a = document.createElement('a');
      a.download = filename || 'turtle_art.png';
      a.href = out.toDataURL('image/png');
      document.body.appendChild(a);
      a.click();
      a.remove();
      return true;
    },

    hasDrawing() {
      const stage = document.getElementById('stage');
      return !!(stage && stage.querySelector('canvas'));
    }
  };

  window.Console = Console;
  window.Runner = Runner;
})();
