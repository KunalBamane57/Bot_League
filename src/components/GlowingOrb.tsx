import { useEffect, useRef } from 'react'

type GlowingOrbProps = {
  className?: string
  color?: string
  size?: number
  speed?: number
  pulseIntensity?: number
}

function GlowingOrb({
  className = '',
  color = '#ff4c4c',
  size = 300,
  speed = 4,
  pulseIntensity = 0.3,
}: GlowingOrbProps) {
  const orbRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const orb = orbRef.current
    if (!orb) return

    let angle = Math.random() * Math.PI * 2
    let frame: number

    const animate = () => {
      angle += 0.002 * speed
      const x = Math.sin(angle) * 30
      const y = Math.cos(angle * 0.7) * 20
      const scale = 1 + Math.sin(angle * 1.5) * pulseIntensity

      orb.style.transform = `translate(${x}px, ${y}px) scale(${scale})`
      frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [speed, pulseIntensity])

  return (
    <div
      ref={orbRef}
      className={`pointer-events-none absolute rounded-full blur-[80px] ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}44 0%, ${color}11 50%, transparent 70%)`,
      }}
    />
  )
}

export default GlowingOrb
