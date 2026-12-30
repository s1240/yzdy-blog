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

const STORE = 'flower-found'
const BASE = ['种子', '泥土', '雨水', '阳光']

function parse() {
  const els = []
  const byName = {}
  for (const line of DATA.trim().split('\n')) {
    const m = line.match(/^(\S+)(.+?)(?:=(.+))?$/)
    if (!m) continue
    const icon = m[1], name = m[2].trim()
    const from = m[3] ? m[3].split('|').map((s) => s.split('+').map((x) => x.trim())) : []
    const e = { icon, name, from }
    els.push(e)
    byName[name] = e
  }
  return { ELS: els, BY: byName }
}

const { ELS, BY } = parse()

function read(k, d) {
  try {
    return localStorage.getItem(k) ?? d
  } catch {
    return d
  }
}
function write(k, v) {
  try {
    localStorage.setItem(k, v)
  } catch {}
}

let found = (() => {
  try {
    const raw = read(STORE, '')
    if (!raw) return [...BASE]
    const arr = JSON.parse(raw)
    return Array.isArray(arr) && arr.length ? arr : [...BASE]
  } catch {
    return [...BASE]
  }
})()

let slots = ['', '']
let busy = false
let mute = read('flower-mute', '0') === '1'

function q(sel, root = document) {
  return root.querySelector(sel)
}

function msg(t) {
  const el = q('[data-msg]')
  if (el) el.textContent = t || ''
}

function play(freqs) {
  if (mute) return
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    freqs.forEach((f, i) => {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.frequency.value = f
      o.type = 'sine'
      g.gain.value = 0.04
      o.connect(g)
      g.connect(ctx.destination)
      o.start(ctx.currentTime + i * 0.08)
      o.stop(ctx.currentTime + i * 0.08 + 0.18)
    })
  } catch {}
}

function ico(name) {
  const e = BY[name]
  return e ? e.icon : '❓'
}

function drawSlots() {
  document.querySelectorAll('[data-slot]').forEach((el) => {
    const i = Number(el.dataset.slot)
    const n = slots[i]
    el.innerHTML = n ? `<span class="fg-ico">${ico(n)}</span><span>${n}</span>` : ''
  })
  const go = q('[data-go]')
  if (go) go.disabled = !(slots[0] && slots[1]) || busy
}

function draw() {
  const list = q('[data-list]')
  const book = q('[data-bookview]')
  if (!list) return
  list.innerHTML = found
    .map((n) => {
      const e = BY[n]
      return `<button type="button" data-pick="${n}"><span class="fg-ico">${e ? e.icon : '❓'}</span><span>${n}</span></button>`
    })
    .join('')
  if (book) {
    book.innerHTML = ELS.map((e) => {
      const ok = found.includes(e.name)
      return ok
        ? `<button type="button" data-info="${e.name}"><span class="fg-ico">${e.icon}</span><span>${e.name}</span></button>`
        : `<div class="locked"><span class="fg-ico">❔</span><span>???</span></div>`
    }).join('')
  }
  const rank = q('[data-rank]')
  const count = q('[data-count]')
  if (rank) rank.textContent = found.length >= ELS.length ? '花园大师' : found.length >= 30 ? '花匠' : found.length >= 15 ? '小园丁' : '新手'
  if (count) count.textContent = `${found.length}/${ELS.length}`
  const bar = q('[data-bar]')
  if (bar) bar.style.width = `${(found.length / ELS.length) * 100}%`
  const sound = q('[data-sound]')
  if (sound) sound.textContent = mute ? '静音' : '音效'
  const garden = q('[data-garden]')
  if (garden) {
    const show = found.filter((n) => !BASE.includes(n)).slice(-8)
    garden.innerHTML = show.map((n) => `<span class="fg-emoji">${ico(n)}</span>`).join('')
  }
}

function card(name, isNew) {
  const e = BY[name]
  if (!e) return
  const box = q('[data-card]')
  if (!box) return
  const from = e.from.map((r) => r.map((n) => ico(n) + n).join('+')).join(' 或 ')
  box.hidden = false
  box.innerHTML = `<div>
    ${isNew ? '<span class="tag">新发现</span>' : ''}
    <div class="big">${e.icon}</div>
    <h3>${e.name}</h3>
    <p class="from">${from || '基础材料'}</p>
    <button type="button" data-close>好的</button>
  </div>`
  box.querySelector('[data-close]').onclick = () => {
    box.hidden = true
  }
}

function combine() {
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
    let hit = null
    for (const e of ELS) {
      for (const r of e.from) {
        if ((r[0] === a && r[1] === b) || (r[0] === b && r[1] === a)) {
          hit = e
          break
        }
      }
      if (hit) break
    }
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
    out.textContent = hit.icon
    pot.classList.add('pop')
    play(isNew ? [523, 659, 784, 1046] : [440, 554])
    msg(isNew ? `发现了 ${hit.icon}${hit.name}！` : `又合成了 ${hit.icon}${hit.name}`)
    slots = ['', '']
    drawSlots()
    draw()
    setTimeout(() => {
      pot.classList.remove('pop')
      card(hit.name, isNew)
      busy = false
    }, 600)
  }, 700)
}

function init() {
  const root = document.querySelector('.fg')
  if (!root || root.dataset.ready) return
  root.dataset.ready = '1'
  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pick]')
    if (!btn || busy) return
    const n = btn.dataset.pick
    if (!slots[0]) slots[0] = n
    else if (!slots[1]) slots[1] = n
    else {
      slots = [n, '']
    }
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
