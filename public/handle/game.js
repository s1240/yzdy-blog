(function () {
  var INITIALS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'r', 'x', 'w', 'y', 'z', 'c', 's'];
  var TONE_MARKS = {
    a: ['a', 'ā', 'á', 'ǎ', 'à', 'a'],
    e: ['e', 'ē', 'é', 'ě', 'è', 'e'],
    i: ['i', 'ī', 'í', 'ǐ', 'ì', 'i'],
    o: ['o', 'ō', 'ó', 'ǒ', 'ò', 'o'],
    u: ['u', 'ū', 'ú', 'ǔ', 'ù', 'u'],
    v: ['ü', 'ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü'],
  };
  var TRIES = 10;

  function parsePy(ch, raw) {
    var clean = (raw || '').trim().toLowerCase();
    var toneMatch = clean.match(/([0-5])$/);
    var tone = toneMatch ? Number(toneMatch[1]) : 0;
    var body = toneMatch ? clean.slice(0, -1) : clean;
    var init = body ? (INITIALS.find(function (i) { return body.startsWith(i); }) || '') : '';
    var fin = init ? body.slice(init.length) : body;
    if (!fin && init) {
      return { char: ch, init: '', fin: init, tone: tone, parts: [init] };
    }
    var parts = [];
    if (init) parts.push(init);
    if (fin) parts.push(fin);
    return { char: ch, init: init, fin: fin, tone: tone, parts: parts };
  }

  function displayFinal(fin, tone) {
    if (!fin) return '';
    if (!tone || tone === 5) return fin.replace(/v/g, 'ü');
    var idx = -1;
    if (fin.indexOf('a') >= 0) idx = fin.indexOf('a');
    else if (fin.indexOf('o') >= 0) idx = fin.indexOf('o');
    else if (fin.indexOf('e') >= 0) idx = fin.indexOf('e');
    else if (fin.indexOf('iu') >= 0) idx = fin.indexOf('u');
    else if (fin.indexOf('ui') >= 0) idx = fin.indexOf('i');
    else {
      for (var i = fin.length - 1; i >= 0; i--) {
        if ('iuv'.indexOf(fin[i]) >= 0) {
          idx = i;
          break;
        }
      }
    }
    if (idx < 0) return fin.replace(/v/g, 'ü');
    var ch = fin[idx];
    var map = TONE_MARKS[ch];
    var marked = (map && map[tone]) ? map[tone] : ch;
    return (fin.slice(0, idx) + marked + fin.slice(idx + 1)).replace(/v/g, 'ü');
  }

  function take(arr, v) {
    var idx = arr.indexOf(v);
    if (idx >= 0) {
      arr.splice(idx, 1);
      return true;
    }
    return false;
  }

  function testGuess(input, answer) {
    var uChar = [];
    var uTone = [];
    var uParts = [];
    answer.forEach(function (a, i) {
      if (input[i].char !== a.char) uChar.push(a.char);
      if (input[i].tone !== a.tone) uTone.push(a.tone);
      a.parts.forEach(function (p) {
        if (input[i].parts.indexOf(p) < 0) uParts.push(p);
      });
    });

    return input.map(function (a, i) {
      var ans = answer[i];
      return {
        char: ans.char === a.char ? 'exact' : (take(uChar, a.char) ? 'misplaced' : 'none'),
        tone: ans.tone === a.tone ? 'exact' : (take(uTone, a.tone) ? 'misplaced' : 'none'),
        init: (!a.init || ans.parts.indexOf(a.init) >= 0) ? 'exact' : (take(uParts, a.init) ? 'misplaced' : 'none'),
        fin: (!a.fin || ans.parts.indexOf(a.fin) >= 0) ? 'exact' : (take(uParts, a.fin) ? 'misplaced' : 'none'),
      };
    });
  }

  function dayIndex() {
    var now = new Date();
    var start = new Date(2026, 0, 1);
    return Math.max(0, Math.floor((now.getTime() - start.getTime()) / 86400000));
  }

  function initHandle() {
    var root = document.querySelector('[data-hd-root]');
    if (!root || root.dataset.ready) return;
    root.dataset.ready = '1';

    var board = root.querySelector('[data-hd-board]');
    var modeEl = root.querySelector('[data-hd-mode]');
    var notice = root.querySelector('[data-hd-notice]');
    var form = root.querySelector('[data-hd-form]');
    var input = root.querySelector('[data-hd-input]');
    var submitBtn = root.querySelector('[data-hd-submit]');
    var hintBtn = root.querySelector('[data-hd-hint]');
    var dailyBtn = root.querySelector('[data-hd-daily]');
    var randomBtn = root.querySelector('[data-hd-random]');
    if (!board || !modeEl || !notice || !form || !input || !submitBtn || !hintBtn || !dailyBtn || !randomBtn) return;

    notice.textContent = '词库加载中…';
    fetch('/handle/data.json')
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.answers || !data.answers.length) {
          notice.textContent = '词库为空，请稍后重试。';
          return;
        }
        setup(data);
      })
      .catch(function () {
        notice.textContent = '词库加载失败，请刷新重试。';
      });

    function setup(data) {
      function parseWord(word, ansWord) {
        var own = data.idioms[word] ? data.idioms[word].split(' ') : null;
        var ans = (ansWord && data.idioms[ansWord]) ? data.idioms[ansWord].split(' ') : null;
        return Array.from(word).map(function (ch, i) {
          var py = (own && own[i]) || data.chars[ch] || '';
          if (ans && ansWord && ansWord.indexOf(ch) >= 0) {
            py = ans[ansWord.indexOf(ch)] || py;
          }
          return parsePy(ch, py);
        });
      }

      var answer = '';
      var hintChar = '';
      var isDaily = true;
      var guesses = [];
      var finished = false;
      var hinted = false;

      function dailyKey() { return 'yzdy-handle-' + dayIndex(); }
      function saveDaily() {
        if (!isDaily) return;
        try { localStorage.setItem(dailyKey(), JSON.stringify({ guesses: guesses, hinted: hinted })); } catch (e) {}
      }

      function render() {
        var ansParsed = parseWord(answer);
        board.innerHTML = '';
        var won = false;

        guesses.forEach(function (word) {
          var parsed = parseWord(word, answer);
          var res = testGuess(parsed, ansParsed);
          if (res.every(function (r) { return r.char === 'exact'; })) won = true;
          var row = document.createElement('div');
          row.className = 'hd-row';
          parsed.forEach(function (pc, i) {
            var r = res[i];
            var tile = document.createElement('div');
            tile.className = 'hd-tile hd-bg-' + r.char;
            var pyEl = document.createElement('div');
            pyEl.className = 'hd-py';
            var initSpan = document.createElement('span');
            initSpan.className = pc.init ? ('hd-t-' + r.init) : '';
            initSpan.textContent = pc.init;
            var finSpan = document.createElement('span');
            finSpan.className = pc.fin ? ('hd-t-' + r.fin) : '';
            finSpan.textContent = displayFinal(pc.fin, pc.tone);
            if (r.tone === 'misplaced') finSpan.classList.add('hd-tone-mid');
            pyEl.appendChild(initSpan);
            pyEl.appendChild(finSpan);
            var chEl = document.createElement('div');
            chEl.className = 'hd-ch';
            chEl.textContent = pc.char;
            tile.appendChild(pyEl);
            tile.appendChild(chEl);
            row.appendChild(tile);
          });
          board.appendChild(row);
        });

        if (won) {
          finished = true;
          input.disabled = true;
          submitBtn.disabled = true;
          notice.textContent = '猜中啦！「' + answer + '」共用了 ' + guesses.length + ' 次。';
        } else if (guesses.length >= TRIES) {
          finished = true;
          input.disabled = true;
          submitBtn.disabled = true;
          notice.textContent = '次数用完啦，答案是「' + answer + '」。';
        } else if (hinted) {
          notice.textContent = '提示：成语中包含「' + hintChar + '」字';
        }

        if (!finished) {
          var rowEmpty = document.createElement('div');
          rowEmpty.className = 'hd-row';
          for (var c = 0; c < 4; c++) {
            var emptyTile = document.createElement('div');
            emptyTile.className = 'hd-tile hd-empty';
            rowEmpty.appendChild(emptyTile);
          }
          board.appendChild(rowEmpty);
          if (!hinted) {
            notice.textContent = '剩余 ' + (TRIES - guesses.length) + ' 次机会';
          }
        }
      }

      function startGame(daily) {
        isDaily = daily;
        var targetIdx = daily ? (dayIndex() % data.answers.length) : Math.floor(Math.random() * data.answers.length);
        var pair = data.answers[targetIdx];
        answer = pair[0];
        hintChar = pair[1];
        guesses = [];
        hinted = false;
        finished = false;
        notice.textContent = '';
        input.value = '';
        input.disabled = false;
        submitBtn.disabled = false;
        modeEl.textContent = daily ? ('每日成语 #' + (dayIndex() + 1)) : '随机成语练习';

        if (daily) {
          try {
            var saved = JSON.parse(localStorage.getItem(dailyKey()) || 'null');
            if (saved && Array.isArray(saved.guesses)) {
              guesses = saved.guesses.slice(0, TRIES);
              hinted = !!saved.hinted;
            }
          } catch (e) {}
        }
        render();
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (finished) return;
        var clean = Array.from(input.value).filter(function (c) {
          var code = c.charCodeAt(0);
          return code >= 0x4e00 && code <= 0x9fff;
        }).join('');
        if (clean.length !== 4) {
          notice.textContent = '请输入恰好 4 个汉字的四字成语';
          return;
        }
        guesses.push(clean);
        input.value = '';
        saveDaily();
        render();
      });

      hintBtn.addEventListener('click', function () {
        if (finished) return;
        hinted = true;
        saveDaily();
        render();
      });
      dailyBtn.addEventListener('click', function () { startGame(true); });
      randomBtn.addEventListener('click', function () { startGame(false); });

      startGame(true);
    }
  }

  document.addEventListener('astro:page-load', initHandle);
  initHandle();
})();
