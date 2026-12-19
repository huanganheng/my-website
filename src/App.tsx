import Hero from './components/Hero'
import Navbar from './components/Navbar'
import ProjectSection from './components/ProjectSection'
import AboutSection from './components/AboutSection'

function App() {
  return (
    <>
      <Navbar />
      {/* 主内容 landmark：SEO 语义化（design D2），导航 header 保持在 main 外 */}
      <main>
        <Hero />
        <ProjectSection />
        <AboutSection />
        {/* 占位区块：供导航栏「联系我」锚点跳转，真实内容在后续变更实现 */}
        <section
          id="contact"
          className="flex min-h-[60vh] items-center justify-center bg-slate-50 dark:bg-slate-950"
        >
          <p className="text-xl text-slate-400">联系区块建设中</p>
        </section>
      </main>
    </>
  )
}

export default App
