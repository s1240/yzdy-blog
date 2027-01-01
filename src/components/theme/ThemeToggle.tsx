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

// 图标表示可切换到的目标主题：浅色显示月亮，深色显示太阳。
const ThemeToggle = () => {
  const handleClick = () => {
    const toDark = !document.documentElement.classList.contains('dark')
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const next: Theme = toDark === systemDark ? 'system' : toDark ? 'dark' : 'light'

    themeStore.set(next)
    window.__theme?.setTheme(next)
  }

  return (
    <button
      onClick={handleClick}
      className="ina-theme-toggle relative size-5 flex items-center justify-center cursor-pointer hover:scale-105 active:scale-90"
      aria-label="切换深浅色主题"
      title="切换深浅色主题"
    >
      <span className="ina-theme-icon-moon icon-[lucide--moon] size-5" aria-hidden="true"></span>
      <span className="ina-theme-icon-sun icon-[lucide--sun] size-5" aria-hidden="true"></span>
    </button>
  )
}

export default ThemeToggle
