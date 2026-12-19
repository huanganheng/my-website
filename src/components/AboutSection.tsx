import { avatar, brandLabel, introParagraphs } from '../data/about'

function AboutSection() {
  return (
    // 关于我：本区域不引入任何 transition/animate（站点克制基调，design D7）
    <section id="about" className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">关于我</h2>
        <div className="mt-8 grid grid-cols-1 items-start gap-10 md:grid-cols-2">
          {/* 照片列：固定 4:5 容器防加载失败塌陷，懒加载（design D5） */}
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
            <img
              src={avatar}
              alt="黄安恒的个人照片"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          {/* 简介列：三段文字 + 品牌标签 */}
          <div className="flex flex-col gap-6">
            <div className="space-y-4">
              {introParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-slate-600 dark:text-slate-400"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div>
              <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                {brandLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
