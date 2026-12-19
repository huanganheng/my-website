import { useState } from 'react'

const THEME_KEY = 'theme'

type Theme = 'light' | 'dark'

function readCurrentTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function ThemeToggle() {
  // 初始值来自 index.html 内联脚本写入的 <html> class，与首帧渲染一致
  const [theme, setTheme] = useState<Theme>(readCurrentTheme)

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', next === 'dark')
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // localStorage 不可用时仅切换当前视图，刷新后回退跟随系统偏好
    }
    setTheme(next)
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="切换亮暗主题"
      className="rounded-full border border-slate-300 bg-white/60 px-4 py-2 text-sm text-slate-700 dark:border-slate-600 dark:bg-slate-800/60 dark:text-slate-200"
    >
      {theme === 'dark' ? '切换为亮色模式' : '切换为暗色模式'}
    </button>
  )
}

export default ThemeToggle
