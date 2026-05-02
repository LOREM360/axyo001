import { useEffect, useMemo, useRef, useState } from 'react'

export type GlobePin = {
  id: string
  lat: number
  lng: number
  label: string
  sub?: string
}

type Projected = { x: number; y: number; z: number }

export function Globe({
  pins,
  size = 280,
  speed = 9,
  onPinClick,
  highlightId
}: {
  pins: GlobePin[]
  size?: number
  speed?: number
  onPinClick?: (p: GlobePin) => void
  highlightId?: string
}) {
  const [rotation, setRotation] = useState(0)
  const last = useRef(performance.now())
  const paused = useRef(false)

  useEffect(() => {
    let raf = 0
    const tick = (now: number) => {
      const dt = (now - last.current) / 1000
      last.current = now
      if (!paused.current) setRotation(r => (r + speed * dt) % 360)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [speed])

  const r = size / 2 - 4
  const project = (lat: number, lng: number): Projected => {
    const phi = (lat * Math.PI) / 180
    const lam = ((lng - rotation) * Math.PI) / 180
    return {
      x: r * Math.cos(phi) * Math.sin(lam),
      y: -r * Math.sin(phi),
      z: r * Math.cos(phi) * Math.cos(lam)
    }
  }

  const dots = useMemo(() => {
    const out: { lat: number; lng: number }[] = []
    for (let lat = -75; lat <= 75; lat += 12) {
      const cosL = Math.cos((lat * Math.PI) / 180)
      const step = Math.max(8, 12 / Math.max(0.18, cosL))
      for (let lng = 0; lng < 360; lng += step) out.push({ lat, lng })
    }
    return out
  }, [])

  const half = size / 2

  return (
    <svg
      viewBox={`-${half} -${half} ${size} ${size}`}
      width={size}
      height={size}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onTouchStart={() => (paused.current = true)}
      onTouchEnd={() => (paused.current = false)}
      className="block select-none"
    >
      <defs>
        <radialGradient id="sphereFill" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="rgba(200,242,90,0.16)" />
          <stop offset="60%" stopColor="rgba(20,28,18,0.85)" />
          <stop offset="100%" stopColor="rgba(5,8,5,1)" />
        </radialGradient>
        <radialGradient id="atmos" cx="50%" cy="50%" r="55%">
          <stop offset="80%" stopColor="rgba(200,242,90,0)" />
          <stop offset="100%" stopColor="rgba(200,242,90,0.35)" />
        </radialGradient>
        <filter id="pinGlow"><feGaussianBlur stdDeviation="1.4" /></filter>
      </defs>

      <circle cx="0" cy="0" r={r + 4} fill="url(#atmos)" />
      <circle cx="0" cy="0" r={r} fill="url(#sphereFill)" stroke="rgba(200,242,90,0.18)" strokeWidth="0.5" />

      {[-60, -30, 0, 30, 60].map(lat => {
        const phi = (lat * Math.PI) / 180
        const ry = r * Math.cos(phi) // ellipse vertical radius after rotation
        return (
          <ellipse
            key={`p${lat}`}
            cx={0}
            cy={-r * Math.sin(phi)}
            rx={r}
            ry={ry * 0.06}
            fill="none"
            stroke="rgba(200,242,90,0.06)"
            strokeWidth="0.5"
          />
        )
      })}

      {dots.map((d, i) => {
        const p = project(d.lat, d.lng)
        if (p.z <= 0) return null
        const op = 0.15 + 0.65 * (p.z / r)
        const sz = 0.6 + 0.7 * (p.z / r)
        return <circle key={i} cx={p.x} cy={p.y} r={sz} fill="rgba(200,242,90,0.55)" opacity={op} />
      })}

      {pins.map(pin => {
        const p = project(pin.lat, pin.lng)
        const visible = p.z > -r * 0.05
        if (!visible) return null
        const front = p.z > 0
        const isHi = highlightId === pin.id
        const op = front ? 1 : 0.35
        return (
          <g
            key={pin.id}
            transform={`translate(${p.x}, ${p.y})`}
            opacity={op}
            style={{ cursor: onPinClick ? 'pointer' : 'default' }}
            onClick={() => onPinClick?.(pin)}
          >
            <circle r={isHi ? 8 : 6} fill="#c8f25a" opacity="0.18" filter="url(#pinGlow)" />
            <circle r={isHi ? 4.2 : 3.2} fill="#c8f25a" />
            <circle r={1.2} fill="#0a0c0a" />
          </g>
        )
      })}
    </svg>
  )
}
