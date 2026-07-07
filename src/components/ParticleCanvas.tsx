import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  z: number
  vx: number
  vy: number
  vz: number
  size: number
  opacity: number
  color: string
}

type ParticleCanvasProps = {
  className?: string
  particleCount?: number
  colors?: string[]
  speed?: number
  connectDistance?: number
  mouseInfluence?: number
}

function ParticleCanvas({
  className = '',
  particleCount = 60,
  colors = ['#ff4c4c', '#ff6b6b', '#ffffff', '#2d1bff', '#ff8f8f'],
  speed = 0.3,
  connectDistance = 120,
  mouseInfluence = 80,
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>(0)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const particlesRef = useRef<Particle[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
    }

    const initParticles = () => {
      particlesRef.current = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 400,
        vx: (Math.random() - 0.5) * speed,
        vy: (Math.random() - 0.5) * speed,
        vz: (Math.random() - 0.5) * speed * 0.5,
        size: Math.random() * 2.5 + 0.5,
        opacity: Math.random() * 0.6 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      }))
    }

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    const onMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 }
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      const particles = particlesRef.current
      const mouse = mouseRef.current

      // Update and draw particles
      for (const p of particles) {
        // 3D perspective
        const perspective = 600
        const scale = perspective / (perspective + p.z)
        const screenX = width / 2 + (p.x - width / 2) * scale
        const screenY = height / 2 + (p.y - height / 2) * scale
        const screenSize = p.size * scale

        // Mouse repulsion
        const dx = screenX - mouse.x
        const dy = screenY - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < mouseInfluence && dist > 0) {
          const force = (mouseInfluence - dist) / mouseInfluence
          p.vx += (dx / dist) * force * 0.3
          p.vy += (dy / dist) * force * 0.3
        }

        // Dampen velocity
        p.vx *= 0.99
        p.vy *= 0.99
        p.vz *= 0.99

        // Update position
        p.x += p.vx
        p.y += p.vy
        p.z += p.vz

        // Wrap around edges
        if (p.x < -20) p.x = width + 20
        if (p.x > width + 20) p.x = -20
        if (p.y < -20) p.y = height + 20
        if (p.y > height + 20) p.y = -20
        if (p.z < 0) p.z = 400
        if (p.z > 400) p.z = 0

        // Draw particle glow
        const gradient = ctx.createRadialGradient(
          screenX, screenY, 0,
          screenX, screenY, screenSize * 3
        )
        gradient.addColorStop(0, p.color)
        gradient.addColorStop(1, 'transparent')

        ctx.globalAlpha = p.opacity * scale
        ctx.beginPath()
        ctx.arc(screenX, screenY, screenSize, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()

        // Glow effect
        ctx.beginPath()
        ctx.arc(screenX, screenY, screenSize * 2.5, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.globalAlpha = p.opacity * scale * 0.3
        ctx.fill()
      }

      // Draw connections
      ctx.globalAlpha = 1
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const perspective = 600
          const scaleA = perspective / (perspective + a.z)
          const scaleB = perspective / (perspective + b.z)
          const ax = width / 2 + (a.x - width / 2) * scaleA
          const ay = height / 2 + (a.y - height / 2) * scaleA
          const bx = width / 2 + (b.x - width / 2) * scaleB
          const by = height / 2 + (b.y - height / 2) * scaleB

          const dx = ax - bx
          const dy = ay - by
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < connectDistance) {
            const alpha = (1 - dist / connectDistance) * 0.15
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            ctx.lineTo(bx, by)
            ctx.strokeStyle = `rgba(255, 76, 76, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      animationRef.current = requestAnimationFrame(draw)
    }

    resize()
    initParticles()

    window.addEventListener('resize', resize)
    canvas.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('mouseleave', onMouseLeave)

    animationRef.current = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('mouseleave', onMouseLeave)
      cancelAnimationFrame(animationRef.current)
    }
  }, [particleCount, colors, speed, connectDistance, mouseInfluence])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-auto absolute inset-0 ${className}`}
      style={{ width: '100%', height: '100%' }}
    />
  )
}

export default ParticleCanvas
