import ParticleCanvas from './ParticleCanvas'

function Hero() {
  return (
    <section id="home" className="relative flex h-dvh flex-col items-center justify-center overflow-hidden bg-[image:var(--hero-gradient)]">
      <ParticleCanvas />
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <h1 className="text-5xl font-bold text-slate-900 dark:text-slate-100">黄安恒</h1>
        <p className="mt-4 text-xl text-slate-700 dark:text-slate-300">全栈工程师</p>
        <p className="mt-6 max-w-xl text-base text-slate-600 dark:text-slate-400">热爱技术，专注大语言模型</p>
        <a
          href="#projects"
          className="mt-10 rounded-lg bg-indigo-600 px-8 py-3 text-white hover:bg-indigo-500 dark:bg-indigo-500 dark:text-white dark:hover:bg-indigo-400"
        >
          查看我的项目
        </a>
      </div>
    </section>
  )
}

export default Hero
