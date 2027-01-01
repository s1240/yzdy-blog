// 2027 跨年：按北京时间倒计时。
// 预览用：网址后加 ?ny=10，表示“10 秒后跨年”；?ny=off 取消预览。
const NEW_YEAR = Date.parse('2027-01-01T00:00:00+08:00')

function target() {
  try {
    const p = new URLSearchParams(location.search).get('ny')
    if (p === 'off') sessionStorage.removeItem('ny-test')
    else if (p !== null) {
      sessionStorage.setItem('ny-test', String(Date.now() + (Number(p) || 0) * 1000))
      history.replaceState(history.state, '', location.pathname + location.hash)
    }
    const test = Number(sessionStorage.getItem('ny-test'))
    if (test) return test
  } catch {}
  return NEW_YEAR
}

export function newYear() {
  const left = target() - Date.now()
  return { left }
}
