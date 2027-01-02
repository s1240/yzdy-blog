(function () {
  var KEY = 'yzdy-muyu-v1';
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  function initMuyu() {
    var root = document.querySelector('[data-muyu-root]');
    if (!root || root.dataset.ready) return;
    root.dataset.ready = '1';

    var btn = root.querySelector('[data-muyu-btn]');
    var floats = root.querySelector('[data-muyu-floats]');
    var ripple = root.querySelector('[data-muyu-ripple]');
    var todayEl = root.querySelector('[data-muyu-today]');
    var totalEl = root.querySelector('[data-muyu-total]');
    var autoBtn = root.querySelector('[data-muyu-auto]');
    var autoLabel = root.querySelector('[data-muyu-auto-label]');
    var soundBtn = root.querySelector('[data-muyu-sound]');
    var soundLabel = root.querySelector('[data-muyu-sound-label]');
    var resetBtn = root.querySelector('[data-muyu-reset]');
    var customInput = root.querySelector('[data-muyu-custom]');
    var applyBtn = root.querySelector('[data-muyu-apply]');
    var chips = Array.prototype.slice.call(root.querySelectorAll('[data-phrase]'));
    if (!btn || !floats || !ripple || !todayEl || !totalEl || !autoBtn || !autoLabel || !soundBtn || !soundLabel || !resetBtn || !customInput || !applyBtn) return;

    var state = { date: todayStr(), today: 0, total: 0, phrase: '功德 +1', sound: true };
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved && typeof saved.total === 'number') {
        state = Object.assign({}, state, saved);
        if (state.date !== todayStr()) {
          state.date = todayStr();
          state.today = 0;
        }
      }
    } catch (e) {}

    function save() {
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    }

    function render() {
      todayEl.textContent = String(state.today);
      totalEl.textContent = String(state.total);
      soundBtn.setAttribute('aria-pressed', String(state.sound));
      soundLabel.textContent = state.sound ? '音效已开' : '音效已关';
      chips.forEach(function (c) {
        var active = c.dataset.phrase === state.phrase;
        c.classList.toggle('is-active', active);
        c.classList.toggle('border-primary', active);
        c.classList.toggle('text-primary', active);
        c.classList.toggle('bg-primary/10', active);
        c.classList.toggle('border-border', !active);
        c.classList.toggle('text-muted-foreground', !active);
      });
    }

    var audioBuffer = null;
    var audioCtx = null;
    var loadingAudio = false;
    function ensureAudio() {
      if (audioCtx || loadingAudio) return;
      loadingAudio = true;
      try {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        var ctx = new Ctx();
        audioCtx = ctx;
        fetch('/muyu/muyu.mp3')
          .then(function (r) { return r.arrayBuffer(); })
          .then(function (b) { return ctx.decodeAudioData(b); })
          .then(function (buf) { audioBuffer = buf; })
          .catch(function () {});
      } catch (e) {}
    }

    function playTone() {
      if (!state.sound) return;
      ensureAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
      if (audioBuffer) {
        var src = audioCtx.createBufferSource();
        src.buffer = audioBuffer;
        src.connect(audioCtx.destination);
        src.start(0);
        return;
      }
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, audioCtx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.28, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    }

    function knock() {
      if (state.date !== todayStr()) {
        state.date = todayStr();
        state.today = 0;
      }
      state.today += 1;
      state.total += 1;
      save();
      todayEl.textContent = String(state.today);
      totalEl.textContent = String(state.total);

      btn.classList.remove('is-hit');
      ripple.classList.remove('is-hit');
      void btn.offsetWidth;
      btn.classList.add('is-hit');
      ripple.classList.add('is-hit');

      var tip = document.createElement('span');
      tip.className = 'my-float';
      tip.textContent = state.phrase;
      tip.style.left = (44 + Math.random() * 12) + '%';
      floats.appendChild(tip);
      setTimeout(function () { tip.remove(); }, 1100);

      playTone();
    }

    btn.addEventListener('click', knock);

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.phrase = chip.dataset.phrase || '功德 +1';
        customInput.value = '';
        save();
        render();
      });
    });

    function applyCustom() {
      var val = customInput.value.trim();
      if (!val) return;
      state.phrase = val.slice(0, 12);
      save();
      render();
    }
    applyBtn.addEventListener('click', applyCustom);
    customInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') applyCustom();
    });

    var timer = null;
    function stopAuto() {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
      autoBtn.setAttribute('aria-pressed', 'false');
      autoBtn.classList.remove('border-primary', 'text-primary');
      autoLabel.textContent = '自动敲击';
    }
    autoBtn.addEventListener('click', function () {
      if (timer !== null) {
        stopAuto();
      } else {
        knock();
        timer = window.setInterval(knock, 950);
        autoBtn.setAttribute('aria-pressed', 'true');
        autoBtn.classList.add('border-primary', 'text-primary');
        autoLabel.textContent = '停止自动';
      }
    });

    soundBtn.addEventListener('click', function () {
      state.sound = !state.sound;
      save();
      render();
    });

    resetBtn.addEventListener('click', function () {
      state.today = 0;
      save();
      render();
    });

    function onKeyDown(e) {
      if (e.code === 'Space' && document.activeElement !== customInput) {
        e.preventDefault();
        knock();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('astro:before-swap', function () {
      stopAuto();
      document.removeEventListener('keydown', onKeyDown);
    }, { once: true });

    render();
  }

  document.addEventListener('astro:page-load', initMuyu);
  initMuyu();
})();
