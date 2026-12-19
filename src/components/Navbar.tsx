import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'

function Navbar() {
  // 顶部透明；滚动离开顶部后出现半透明底色 + backdrop-blur
  // 状态切换瞬时完成，不加 transition（遵守 hero-section 主规范禁动画条款）
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 0
      // 状态未变化时返回相同值，避免每次滚动都触发重渲染
      setScrolled((prev) => (prev === next ? prev : next))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 ${
        scrolled ? 'bg-white/60 backdrop-blur-md dark:bg-slate-900/60' : 'bg-transparent'
      }`}
    >
      <div className="flex h-full items-center justify-between px-6">
        <span className="text-lg font-bold text-slate-900 dark:text-slate-100">黄安恒</span>
        <div className="flex items-center gap-6">
          <nav aria-label="站点导航" className="flex items-center gap-6">
            <a
              href="#home"
              className="text-sm text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
            >
              首页
            </a>
            <a
              href="#projects"
              className="text-sm text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
            >
              项目
            </a>
            <a
              href="#contact"
              className="text-sm text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
            >
              联系我
            </a>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export default Navbar
