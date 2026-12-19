import { useEffect, useRef } from 'react'

// 粒子密度：每 18000px² 一个粒子，限制在 [20, 80] 区间
const PARTICLE_AREA = 18000
const MIN_PARTICLES = 20
const MAX_PARTICLES = 80
const PARTICLE_MIN_RADIUS = 0.8
const PARTICLE_MAX_RADIUS = 2

interface Particle {
  x: number
  y: number
  radius: number
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // 粒子列表只在画布尺寸变化时重新生成；主题切换仅换色、位置保持不变
  const particlesRef = useRef<Particle[]>([])
  const sizeRef = useRef({ width: 0, height: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const draw = (reposition: boolean) => {
      const context = canvas.getContext('2d')
      if (!context) return

      const dpr = window.devicePixelRatio || 1
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight

      // 尺寸变化或首次渲染时按新面积重新散布，避免拉伸模糊
      if (reposition || sizeRef.current.width !== width || sizeRef.current.height !== height) {
        const count = Math.min(
          MAX_PARTICLES,
          Math.max(MIN_PARTICLES, Math.round((width * height) / PARTICLE_AREA)),
        )
        particlesRef.current = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: PARTICLE_MIN_RADIUS + Math.random() * (PARTICLE_MAX_RADIUS - PARTICLE_MIN_RADIUS),
        }))
        sizeRef.current = { width, height }
      }

      canvas.width = width * dpr
      canvas.height = height * dpr
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      context.clearRect(0, 0, width, height)
      context.fillStyle = getComputedStyle(document.documentElement)
        .getPropertyValue('--particle-color')
        .trim()

      for (const particle of particlesRef.current) {
        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()
      }
    }

    draw(true)

    // 主题切换 = <html> class 变化：仅换色重绘，位置不变
    const themeObserver = new MutationObserver(() => draw(false))
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    // 窗口尺寸变化：按新面积重新散布
    const onResize = () => draw(true)
    window.addEventListener('resize', onResize)

    return () => {
      themeObserver.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
  )
}

export default ParticleCanvas
