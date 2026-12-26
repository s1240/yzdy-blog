import { themeStore, type Theme } from '~/stores/theme'

declare global {
  interface Window {
    __theme?: {
      applyTheme: (theme: Theme, options?: { disableTransition?: boolean }) => void
      getStoredTheme: () => Theme
      setTheme: (theme: Theme, options?: { disableTransition?: boolean }) => void
    }
  }
}

// 点一下就在浅色、深色之间切换。没点过时跟随系统；
// 切回到和系统一致的颜色时，恢复为跟随系统。
const ThemeToggle = () => {
  const handleClick = () => {
    const toDark = !document.documentElement.classList.contains('dark')
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const next: Theme = toDark === systemDark ? 'system' : toDark ? 'dark' : 'light'

    themeStore.set(next)
    window.__theme?.setTheme(next)
  }

  return (
    <button onClick={handleClick} className="relative size-5 flex items-center justify-center cursor-pointer hover:scale-105 active:scale-90" aria-label="切换深浅色">
      <span className="icon-[tabler--sun-filled] size-5 dark:hidden"></span>
      <span className="icon-[tabler--moon-filled] size-5 hidden dark:inline-block"></span>
    </button>
  )
}

export default ThemeToggle
