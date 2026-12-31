// 配方是本站自编的：每行 “图标 名称 = 材料+材料 | 另一种配方”
  const DATA = `
🌰种子
🟤泥土
💧雨水
☀️阳光
🌱嫩芽=种子+泥土|种子+雨水
🌿青草=嫩芽+阳光
🌳树苗=嫩芽+泥土
🍃清风=青草+阳光
🌈彩虹=雨水+阳光
🌫️晨露=雨水+青草
🪷池塘=雨水+泥土
🌙月光=阳光+池塘
❄️霜雪=雨水+清风
🌸花苞=嫩芽+嫩芽|嫩芽+晨露
🌼小雏菊=花苞+阳光
🌻向日葵=小雏菊+阳光
🌷郁金香=花苞+泥土
🌺月季=花苞+雨水
🌹玫瑰=月季+阳光
🤍白玫瑰=玫瑰+月光
💙蓝色妖姬=白玫瑰+彩虹
🪷荷花=花苞+池塘
🪷睡莲=荷花+月光
🌼蒲公英=小雏菊+清风
🍀四叶草=青草+彩虹
🪻薰衣草=青草+花苞
🪻风信子=郁金香+清风
🪻鸢尾=郁金香+彩虹
🪻紫藤=树苗+薰衣草
🌸桃花=树苗+花苞
🌸樱花=桃花+清风
💮梨花=树苗+霜雪|桃花+霜雪
❄️梅花=花苞+霜雪
💮水仙=霜雪+池塘
🌼菊花=小雏菊+霜雪
💮茉莉=花苞+月光
🌙昙花=茉莉+月光
💮栀子花=茉莉+雨水
🌼桂花=树苗+月光
🌺牡丹=月季+泥土
🌺山茶=月季+霜雪
🌺木槿=月季+树苗
💮百合=郁金香+晨露
🌷康乃馨=郁金香+月季
🌸绣球=花苞+彩虹
💐花束=玫瑰+百合|玫瑰+康乃馨
🧺花篮=花束+青草
🏡花园=花篮+树苗
`
  // 花的画法：[花型, 花瓣色, 花心色]
  const LOOK = {
    小雏菊: ['daisy', '#ffffff', '#ffc93c'], 向日葵: ['daisy', '#ffc21f', '#7a4a1c'], 菊花: ['daisy', '#ffab2e', '#e2761b'],
    花苞: ['bud', '#ff8fb1'], 郁金香: ['cup', '#ff6b6b'], 康乃馨: ['ruffle', '#ff7aa8'],
    月季: ['rose', '#f4628c'], 玫瑰: ['rose', '#d81e45'], 白玫瑰: ['rose', '#f4efe6'], 蓝色妖姬: ['rose', '#3d63d8'],
    牡丹: ['ruffle', '#e0408a', '#ffd36b'], 山茶: ['ruffle', '#e53950', '#ffd36b'], 木槿: ['round', '#c77ddb', '#8b1e5b'],
    荷花: ['lotus', '#ff9ec2'], 睡莲: ['lotus', '#b79cf0'], 百合: ['star', '#fff6ee', '#e39a2d'], 水仙: ['star', '#ffffff', '#ffb000'],
    鸢尾: ['star', '#6a5ae0', '#ffd23f'], 栀子花: ['star', '#fdfbf2', '#f2d67c'], 昙花: ['lotus', '#eef3ff'],
    桃花: ['round', '#ffa3bd', '#d6336c'], 樱花: ['round', '#ffd0dd', '#ef7fa0'], 梨花: ['round', '#ffffff', '#b8cc5a'],
    梅花: ['round', '#e8365f', '#ffe08a'], 茉莉: ['round', '#ffffff', '#f3d96b'], 桂花: ['ball', '#ffb627'], 绣球: ['ball', '#7fa6f5'],
    薰衣草: ['spike', '#9a7ce0'], 风信子: ['spike', '#5f86e8'], 紫藤: ['hang', '#a989e6'], 蒲公英: ['puff', '#f4f4f4'], 四叶草: ['clover', '#4fae5c'],
  }
  const WORDS = {
    小雏菊: '藏在心里的喜欢', 向日葵: '目光总是向着你', 菊花: '高洁，长寿', 花苞: '好事正在路上', 郁金香: '真诚的爱意', 康乃馨: '感谢与牵挂',
    月季: '幸福常在', 玫瑰: '我爱你', 白玫瑰: '纯洁的心意', 蓝色妖姬: '难得的相遇', 牡丹: '圆满富贵', 山茶: '谦逊而坚定', 木槿: '温柔的坚持',
    荷花: '清白自在', 睡莲: '安静的梦', 百合: '百年好合', 水仙: '思念', 鸢尾: '好消息要来了', 栀子花: '一生的守候', 昙花: '珍惜这一刻',
    桃花: '好缘分', 樱花: '把握当下的美', 梨花: '纯真的陪伴', 梅花: '不畏寒冷', 茉莉: '请你留下', 桂花: '收获与美好', 绣球: '团聚美满',
    薰衣草: '等待爱情', 风信子: '重新开始', 紫藤: '依恋与长久', 蒲公英: '自由地飞向远方', 四叶草: '幸运', 花束: '把喜欢都送给你', 花篮: '满满的祝福', 花园: '和喜欢的人一起慢慢变老',
  }

  const ELS = DATA.trim().split('\n').map((line) => {
    const [head, recipe = ''] = line.split('=')
    const [icon, name] = head.match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
    return { icon, name, from: recipe ? recipe.split('|').map((r) => r.split('+')) : [] }
  })
  const byName = new Map(ELS.map((e) => [e.name, e]))
  const key = (a, b) => [a, b].sort().join('+')
  const recipes = new Map()
  ELS.forEach((e) => e.from.forEach(([a, b]) => recipes.set(key(a, b), [...(recipes.get(key(a, b)) || []), e])))
  const BASE = ELS.filter((e) => !e.from.length).map((e) => e.name)
  const STORE = 'flower-found'
  const RANKS = [[0, '小小播种人'], [10, '见习园丁'], [20, '巧手花匠'], [32, '花艺师'], [ELS.length, '百花之主']]

  // ---------- 画花 ----------
  // 这几样的表情太新，老电脑（Windows 7）显示不出来，改用自己画的图标
  const DRAWN = {
    泥土: '<path d="M4 38Q10 22 18 25Q24 13 32 24Q41 22 44 38Q44 42 40 42H8Q4 42 4 38Z" fill="#8a5a3b"/><circle cx="16" cy="34" r="2.4" fill="#6b4128"/><circle cx="27" cy="29" r="2" fill="#a87552"/><circle cx="33" cy="36" r="2.6" fill="#6b4128"/>',
    池塘: '<ellipse cx="24" cy="31" rx="21" ry="11" fill="#6fb8e8"/><path d="M10 31q5-3 10 0M27 36q5-3 10 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="27" rx="8" ry="4" fill="#4fae5c"/><path d="M30 27L39 24V30Z" fill="#6fb8e8"/>',
    花篮: '<path d="M12 24Q12 6 24 6Q36 6 36 24" stroke="#a8743f" stroke-width="3" fill="none"/><circle cx="14" cy="21" r="6" fill="#f4628c"/><circle cx="24" cy="18" r="7" fill="#ffc93c"/><circle cx="34" cy="21" r="6" fill="#9a7ce0"/><path d="M5 24H43L37 43H11Z" fill="#c8924f"/><path d="M8 31H40M10 37H38M18 24L20 43M30 24L28 43" stroke="#8d5f2d" stroke-width="1.6"/>',
  }
  const ring = (n, shape, off = 0) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${off + (360 / n) * i} 24 24)">${shape}</g>`).join('')
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
  const line = 'stroke="#000" stroke-opacity=".18" stroke-width=".8"'
  const stem = '<path d="M24 28V46" stroke="#4d9a5a" stroke-width="3" fill="none"/><path d="M24 41q-9 0-11-7 9-1 11 7" fill="#4d9a5a"/>'
  function art(name) {
    if (DRAWN[name]) return `<svg viewBox="0 0 48 48" aria-hidden="true">${DRAWN[name]}</svg>`
    const look = LOOK[name]
    if (!look) return `<span class="fg-emoji">${byName.get(name).icon}</span>`
    const [type, c, m = '#ffd36b'] = look
    const petal = (rx, ry) => `<ellipse cx="24" cy="${24 - ry}" rx="${rx}" ry="${ry}" fill="${c}" ${line}/>`
    const tip = (w) => `<path d="M24 24Q${24 - w} 13 24 3Q${24 + w} 13 24 24Z" fill="${c}" ${line}/>`
    const draw = {
      daisy: () => ring(16, petal(2.6, 10.5)) + dot(24, 24, 7, m),
      round: () => ring(5, petal(8, 10)) + ring(5, `<path d="M24 24V17" stroke="${m}"/>${dot(24, 16, 1.4, m)}`, 36) + dot(24, 24, 3.5, m),
      star: () => ring(3, tip(10)) + ring(3, tip(8), 60) + ring(3, `<path d="M24 24V15" stroke="${m}" stroke-width="1.4"/>${dot(24, 14.5, 1.6, m)}`, 30),
      lotus: () => ring(10, tip(9)) + ring(6, `<path d="M24 24Q17 17 24 11Q31 17 24 24Z" fill="${c}" ${line}/>`, 18) + dot(24, 24, 4.5, '#ffd36b'),
      ruffle: () => ring(9, dot(24, 12, 7, c).replace('/>', ` ${line}/>`)) + ring(6, dot(24, 17, 5.5, c).replace('/>', ` ${line}/>`), 20) + ring(5, dot(24, 21, 1.6, m)),
      rose: () => dot(24, 24, 20, c) + ring(3, `<path d="M24 24Q16 16 24 8Q32 16 24 24Z" fill="${c}" ${line}/>`) + ring(5, `<path d="M24 24Q18 18 24 12Q30 18 24 24Z" fill="${m}" opacity=".55"/>`, 20) + dot(24, 24, 5, m),
      cup: () => `<path d="M12 28Q14 12 24 8Q34 12 36 28Z" fill="${c}" ${line}/>` + `<path d="M14 28Q16 16 24 12Q32 16 34 28Z" fill="${m}" opacity=".35"/>` + stem,
      bud: () => `<ellipse cx="24" cy="20" rx="9" ry="12" fill="${c}" ${line}/>` + `<ellipse cx="24" cy="18" rx="5" ry="8" fill="#fff" opacity=".25"/>` + stem,
      spike: () => stem + Array.from({ length: 14 }, (_, i) => dot(24 + (i % 2 ? 1 : -1) * (2 + i * 0.45), 4 + i * 2.2, 3.2 - i * 0.12, c)).join(''),
      hang: () => '<path d="M6 7q18-6 36 1" stroke="#6b4a2b" stroke-width="3" fill="none"/>' + [[12, 8], [24, 7], [36, 9]].map(([x, y]) => Array.from({ length: 8 }, (_, i) => dot(x + (i % 2 ? 2.5 : -2.5) * (1 - i / 9), y + 3 + i * (x === 24 ? 4.6 : 3.4), 3.6 - i * 0.28, c)).join('')).join(''),
      ball: () => [[24, 10], [13, 17], [35, 17], [24, 22], [12, 30], [36, 30], [24, 35]].map(([x, y]) => `<g transform="translate(${x - 24} ${y - 24})">${ring(4, dot(24, 19.5, 4.6, c))}${dot(24, 24, 1.8, '#fff')}</g>`).join(''),
      puff: () => stem + ring(18, `<path d="M24 24V7" stroke="#c9ced6"/>${dot(24, 6.5, 2.3, c).replace('/>', ' stroke="#aab" stroke-width=".6"/>')}`) + dot(24, 24, 4, '#b9a06a'),
      clover: () => stem + ring(4, `<path d="M24 24C12 18 12 5 20 6q3 1 4 4 1-3 4-4c8-1 8 12-4 18Z" fill="${c}" ${line}/>`, 45),
    }
    return `<svg viewBox="0 0 48 48" aria-hidden="true">${draw[type]()}</svg>`
  }

  // ---------- 音效 ----------
  let audio
  function chime(notes) {
    try {
      audio ||= new AudioContext()
      audio.resume()
      notes.forEach((f, i) => {
        const o = audio.createOscillator()
        const g = audio.createGain()
        const t = audio.currentTime + i * 0.09
        o.frequency.value = f
        g.gain.setValueAtTime(0.08, t)
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.35)
        o.connect(g).connect(audio.destination)
        o.start(t)
        o.stop(t + 0.4)
      })
    } catch {}
  }

  function init() {
    const root = document.querySelector('.fg')
    if (!root || root.dataset.ready) return
    root.dataset.ready = '1'
    const q = (s) => root.querySelector(s)
    const read = (k) => {
      try {
        return localStorage.getItem(k)
      } catch {
        return null
      }
    }
    const write = (k, v) => {
      try {
        localStorage.setItem(k, v)
      } catch {}
    }
    let found = [...BASE]
    try {
      const saved = JSON.parse(read(STORE) || '[]')
      found = [...new Set([...BASE, ...saved.filter((n) => byName.has(n))])]
    } catch {}
    let mute = read('flower-mute') === '1'
    let slots = ['', '']
    let busy = false
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const play = (n) => !mute && chime(n)
    const msg = (t) => (q('[data-msg]').textContent = t)
    const rank = () => [...RANKS].reverse().find(([n]) => found.length >= n)[1]

    const chip = (n) => `<span class="fg-ico">${art(n)}</span><span>${n}</span>`
    const drawSlots = () => {
      slots.forEach((n, i) => (q(`[data-slot="${i}"]`).innerHTML = n ? chip(n) : '<span class="fg-ico">＋</span><span>点下面选</span>'))
      ;q('[data-go]').disabled = busy || !slots[0] || !slots[1]
    }
    const draw = (fresh = []) => {
      q('[data-count]').textContent = `已发现 ${found.length} / ${ELS.length}`
      q('[data-rank]').textContent = rank()
      q('[data-bar]').style.width = `${(found.length / ELS.length) * 100}%`
      q('[data-sound]').textContent = mute ? '声音关' : '声音开'
      q('[data-list]').innerHTML = found.map((n) => `<button type="button" data-name="${n}" class="${fresh.includes(n) ? 'fresh' : ''}">${chip(n)}</button>`).join('')
      q('[data-bookview]').innerHTML = ELS.map((e) =>
        found.includes(e.name) ? `<button type="button" data-info="${e.name}">${chip(e.name)}</button>` : '<span class="locked"><span class="fg-ico">？</span><span>未发现</span></span>',
      ).join('')
      q('[data-garden]').innerHTML = found.filter((n) => LOOK[n]).slice(-14).map((n, i) => `<span style="animation-delay:-${(i % 5) * 0.7}s">${art(n)}</span>`).join('')
    }

    const card = (n, isNew) => {
      const c = q('[data-card]')
      const r = byName.get(n).from[0]
      c.innerHTML = `<div>${isNew ? '<p class="tag">新发现</p>' : ''}<div class="big">${art(n)}</div><h3>${n}</h3>${WORDS[n] ? `<p class="words">花语：${WORDS[n]}</p>` : ''}<p class="from">${r ? `${r[0]} ＋ ${r[1]}` : '大自然的馈赠'}</p><button type="button">收下</button></div>`
      c.hidden = false
    }
    q('[data-card]').addEventListener('click', (e) => {
      const t = e.target
      if (t.tagName === 'BUTTON' || t === q('[data-card]')) q('[data-card]').hidden = true
    })

    const burst = (colors, n) => {
      if (calm) return
      const fx = q('[data-fx]')
      const pot = q('[data-pot]').getBoundingClientRect()
      const box = fx.getBoundingClientRect()
      for (let i = 0; i < n; i++) {
        const p = document.createElement('i')
        p.className = 'ghost'
        p.style.left = pot.left + pot.width / 2 - box.left + 'px'
        p.style.top = pot.top + pot.height / 2 - box.top + 'px'
        p.style.color = colors[i % colors.length]
        p.textContent = '❀'
        const ang = Math.random() * Math.PI * 2
        const dist = 40 + Math.random() * 80
        p.animate(
          [
            { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
            { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist}px)) scale(0)`, opacity: 0 },
          ],
          { duration: 700 + Math.random() * 400, easing: 'ease-out', fill: 'forwards' },
        )
        fx.appendChild(p)
        setTimeout(() => p.remove(), 1200)
      }
    }

    const combine = () => {
      if (busy || !slots[0] || !slots[1]) return
      busy = true
      const a = slots[0],
        b = slots[1]
      const pot = q('[data-pot]')
      const out = q('[data-out]')
      pot.classList.add('boil')
      play([523, 659, 784])
      setTimeout(() => {
        pot.classList.remove('boil')
        const hits = recipes.get(key(a, b)) || []
        const hit = hits[0]
        if (!hit) {
          pot.classList.add('shake')
          out.textContent = '💦'
          msg('好像合不成…换两样试试')
          play([200, 150])
          setTimeout(() => {
            pot.classList.remove('shake')
            out.textContent = '✨'
            busy = false
            drawSlots()
          }, 500)
          return
        }
        const isNew = !found.includes(hit.name)
        if (isNew) {
          found.push(hit.name)
          write(STORE, JSON.stringify(found))
        }
        out.innerHTML = art(hit.name)
        pot.classList.add('pop')
        play(isNew ? [523, 659, 784, 1046] : [440, 554])
        if (LOOK[hit.name]) burst(['#ff8fb1', '#ffd36b', '#a5d98a', '#7fa6f5'], isNew ? 12 : 6)
        const icon = LOOK[hit.name] || DRAWN[hit.name] ? '' : hit.icon
        msg(isNew ? `发现了 ${icon}${hit.name}！` : `又合成了 ${icon}${hit.name}`)
        slots = ['', '']
        drawSlots()
        draw(isNew ? [hit.name] : [])
        setTimeout(() => {
          pot.classList.remove('pop')
          card(hit.name, isNew)
          busy = false
        }, 600)
      }, 700)
    }

    root.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-name]')
      if (!btn || busy) return
      const n = btn.dataset.name
      if (!slots[0]) slots[0] = n
      else if (!slots[1]) slots[1] = n
      else slots = [n, '']
      msg(slots[1] ? '可以点「合成」了' : '再选一样')
      play([660])
      drawSlots()
      const stage = q('[data-stage]')
      if (slots[0] && slots[1] && stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    root.querySelectorAll('[data-slot]').forEach((el) =>
      el.addEventListener('click', () => {
        if (busy) return
        slots[Number(el.dataset.slot)] = ''
        drawSlots()
      }),
    )
    q('[data-go]').addEventListener('click', combine)
    q('[data-bookview]').addEventListener('click', (e) => {
      const b = e.target.closest('[data-info]')
      if (!b) return
      card(b.dataset.info, false)
      q('[data-stage]').scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    })
    q('[data-book]').addEventListener('click', () => {
      const open = q('[data-bookview]').hidden
      q('[data-bookview]').hidden = !open
      q('[data-list]').hidden = open
      q('[data-book]').setAttribute('aria-pressed', String(open))
    })
    q('[data-hint]').addEventListener('click', () => {
      if (busy) return
      for (const e of ELS) {
        if (found.includes(e.name)) continue
        const r = e.from.find((r) => r.every((n) => found.includes(n)))
        if (!r) continue
        slots = [r[0], r[1]]
        msg('材料放好了，点“合成”吧')
        return drawSlots()
      }
      msg('全部种出来啦！')
    })
    q('[data-sound]').addEventListener('click', () => {
      mute = !mute
      write('flower-mute', mute ? '1' : '0')
      draw()
    })
    q('[data-reset]').addEventListener('click', () => {
      if (busy || !confirm('清空花园，从头开始？')) return
      found = [...BASE]
      slots = ['', '']
      write(STORE, JSON.stringify(found))
      q('[data-out]').textContent = '✨'
      q('[data-card]').hidden = true
      msg('')
      drawSlots()
      draw()
    })
    drawSlots()
    draw()
    msg('选两样东西放进来')
  }
  init()
  document.addEventListener('astro:page-load', init)
