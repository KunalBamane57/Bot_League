import { useEffect, useRef, useState } from 'react'

type Robot3DProps = {
  className?: string
}

function Robot3D({ className = '' }: Robot3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const frameRef = useRef<number>(0)
  const timeRef = useRef(0)

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const x = (e.clientY - centerY) / rect.height * 15
      const y = (e.clientX - centerX) / rect.width * 15

      setRotation({ x: -x, y })
    }

    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [])

  useEffect(() => {
    const animate = () => {
      timeRef.current += 0.01
      frameRef.current = requestAnimationFrame(animate)
    }
    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [])

  const floatY = Math.sin(Date.now() * 0.002) * 8

  return (
    <div
      ref={containerRef}
      className={`robot-3d-container ${className}`}
      style={{ perspective: '800px' }}
    >
      <div
        className="robot-3d-scene"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) translateY(${floatY}px)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.15s ease-out',
        }}
      >
        {/* Robot Head */}
        <div className="robot-head" style={{ transformStyle: 'preserve-3d' }}>
          {/* Main body - front face */}
          <div
            className="absolute"
            style={{
              width: '120px',
              height: '100px',
              background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
              border: '2px solid rgba(255, 76, 76, 0.4)',
              borderRadius: '20px 20px 8px 8px',
              boxShadow: '0 0 30px rgba(255, 76, 76, 0.2), inset 0 0 20px rgba(255, 76, 76, 0.05)',
              transform: 'translateZ(30px)',
              left: '50%',
              top: '0',
              marginLeft: '-60px',
            }}
          >
            {/* Eyes */}
            <div className="flex justify-center gap-6 pt-6">
              <div className="robot-eye" style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 40% 40%, #ff6b6b, #ff4c4c, #cc0000)',
                boxShadow: '0 0 15px #ff4c4c, 0 0 30px rgba(255, 76, 76, 0.5)',
                animation: 'robotEyePulse 2s ease-in-out infinite',
              }} />
              <div className="robot-eye" style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 40% 40%, #ff6b6b, #ff4c4c, #cc0000)',
                boxShadow: '0 0 15px #ff4c4c, 0 0 30px rgba(255, 76, 76, 0.5)',
                animation: 'robotEyePulse 2s ease-in-out infinite 0.3s',
              }} />
            </div>
            {/* Mouth */}
            <div className="flex justify-center mt-4">
              <div style={{
                width: '40px',
                height: '6px',
                background: 'linear-gradient(90deg, transparent, #ff4c4c, #2d1bff, #ff4c4c, transparent)',
                borderRadius: '3px',
                boxShadow: '0 0 10px rgba(255, 76, 76, 0.3)',
                animation: 'robotMouthGlow 3s ease-in-out infinite',
              }} />
            </div>
          </div>

          {/* Antenna */}
          <div
            style={{
              position: 'absolute',
              width: '4px',
              height: '30px',
              background: 'linear-gradient(to top, #333, #555)',
              left: '50%',
              top: '-30px',
              marginLeft: '-2px',
              transform: 'translateZ(30px)',
            }}
          >
            <div style={{
              position: 'absolute',
              top: '-8px',
              left: '-6px',
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #ff4c4c, #aa0000)',
              boxShadow: '0 0 20px #ff4c4c, 0 0 40px rgba(255, 76, 76, 0.3)',
              animation: 'antennaPulse 1.5s ease-in-out infinite',
            }} />
          </div>

          {/* Body */}
          <div
            style={{
              position: 'absolute',
              width: '100px',
              height: '80px',
              background: 'linear-gradient(180deg, #222 0%, #1a1a1a 100%)',
              border: '2px solid rgba(255, 76, 76, 0.25)',
              borderRadius: '8px 8px 16px 16px',
              top: '108px',
              left: '50%',
              marginLeft: '-50px',
              transform: 'translateZ(25px)',
              boxShadow: '0 0 20px rgba(255, 76, 76, 0.1)',
            }}
          >
            {/* Chest light */}
            <div className="flex justify-center pt-4">
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                border: '2px solid rgba(45, 27, 255, 0.5)',
                background: 'radial-gradient(circle, rgba(45, 27, 255, 0.3), transparent)',
                boxShadow: '0 0 15px rgba(45, 27, 255, 0.3)',
                animation: 'chestPulse 2.5s ease-in-out infinite',
              }} />
            </div>
            {/* Circuit lines */}
            <div className="flex justify-center gap-2 mt-3">
              {[0, 1, 2].map((i) => (
                <div key={i} style={{
                  width: '16px',
                  height: '2px',
                  background: `rgba(255, 76, 76, ${0.2 + i * 0.15})`,
                  borderRadius: '1px',
                  animation: `circuitBlink 2s ease-in-out infinite ${i * 0.3}s`,
                }} />
              ))}
            </div>
          </div>

          {/* Left arm */}
          <div
            style={{
              position: 'absolute',
              width: '20px',
              height: '65px',
              background: 'linear-gradient(180deg, #333, #222)',
              border: '1px solid rgba(255, 76, 76, 0.2)',
              borderRadius: '10px',
              top: '112px',
              left: '50%',
              marginLeft: '-74px',
              transform: 'translateZ(20px) rotateZ(8deg)',
              transformOrigin: 'top center',
              animation: 'armSwing 3s ease-in-out infinite',
            }}
          />

          {/* Right arm */}
          <div
            style={{
              position: 'absolute',
              width: '20px',
              height: '65px',
              background: 'linear-gradient(180deg, #333, #222)',
              border: '1px solid rgba(255, 76, 76, 0.2)',
              borderRadius: '10px',
              top: '112px',
              left: '50%',
              marginLeft: '54px',
              transform: 'translateZ(20px) rotateZ(-8deg)',
              transformOrigin: 'top center',
              animation: 'armSwing 3s ease-in-out infinite 1.5s',
            }}
          />

          {/* Shadow/glow underneath */}
          <div
            style={{
              position: 'absolute',
              width: '140px',
              height: '20px',
              background: 'radial-gradient(ellipse, rgba(255, 76, 76, 0.25), transparent)',
              borderRadius: '50%',
              top: '200px',
              left: '50%',
              marginLeft: '-70px',
              filter: 'blur(8px)',
              animation: 'shadowPulse 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default Robot3D
