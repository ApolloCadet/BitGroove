// ─── Pixel Art SVG Components ─────────────────────────────────────────────────

export function BitGrooveIcon({ size = 32, color = '#F2C66D', spin = false }: { size?: number; color?: string; spin?: boolean }) {
  return (<svg width={size} height={size} viewBox="0 0 16 16" className={`pixel-art ${spin ? 'spin-slow' : ''}`} style={{ imageRendering: 'pixelated' }}>
    <circle cx="8" cy="8" r="7" fill="#1a1a2e" stroke={color} strokeWidth="1.5" />
    <circle cx="8" cy="8" r="4" fill="#24243A" stroke={color} strokeWidth="0.5" />
    <circle cx="8" cy="8" r="1.5" fill={color} />
    <line x1="1" y1="8" x2="5" y2="8" stroke={color} strokeWidth="0.5" opacity="0.4" />
    <line x1="11" y1="8" x2="15" y2="8" stroke={color} strokeWidth="0.5" opacity="0.4" />
    <line x1="8" y1="1" x2="8" y2="5" stroke={color} strokeWidth="0.5" opacity="0.4" />
    <line x1="8" y1="11" x2="8" y2="15" stroke={color} strokeWidth="0.5" opacity="0.4" />
  </svg>)
}

export function PixelVinyl({ size = 32, color = '#F2C66D' }: { size?: number; color?: string; }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 32 32">
      <path d="M0 0h32v32H0z" fill="none" />
      <path fill={color} d="M30.47 12.19V9.14h-1.52V6.1h-1.52V4.57H25.9V3.05h-3.04V1.53h-3.05V0h-7.62v1.53H9.14v1.52H6.09v1.52H4.57V6.1H3.05v3.04H1.52v3.05H0v7.62h1.52v3.05h1.53v3.05h1.52v1.52h1.52v1.52h3.05v1.53h3.05V32h7.62v-1.52h3.05v-1.53h3.04v-1.52h1.53v-1.52h1.52v-3.05h1.52v-3.05H32v-7.62ZM18.28 6.1h3.05v1.52h1.53v1.52h1.52v1.53h1.52v3.05h-1.52v-3.05h-1.52V9.14h-1.53V7.62h-3.05Zm7.62 10.66v3.05h-1.52v1.52h-1.52v1.53h-1.53v1.52h-1.52v1.53h-3.05v-1.53h3.05v-1.52h1.52v-1.53h1.53v-1.52h1.52v-3.05ZM4.57 10.67v4.57H3.05v-4.57zV9.14h1.52V7.62h1.53V6.1h1.52V4.57h1.53V3.05h4.57v1.52h-4.57V6.1H9.14v1.52H7.62v1.52H6.09v1.53ZM15.24 6.1v1.52h-3.05v1.52h-1.52v1.53H9.14v1.52H7.62v3.05H6.09v-3.05h1.53v-1.52h1.52V9.14h1.53V7.62h1.52V6.1Zm-1.53 19.81h-3.04v-1.53H9.14v-1.52H7.62v-1.53H6.09v-3.04h1.53v3.04h1.52v1.53h1.53v1.52h3.04Zm-1.52-7.62v-4.57h1.52v-1.53h4.57v1.53h1.53v4.57h-1.53v1.52h-4.57v-1.52Zm16.76 3.04h-1.52v1.53H25.9v1.52h-1.52v1.53h-1.52v1.52h-1.53v1.52h-4.57v-1.52h4.57v-1.52h1.53v-1.53h1.52v-1.52h1.52v-1.53h1.53v-4.57h1.52Z" />
      <path fill={color} d="M15.24 15.24h1.52v1.52h-1.52Z" />
    </svg>

  )
}

export function PixelCassette({ size = 24, color = '#A69BC8' }: { size?: number; color?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 32 32">
      <path d="M0 0h32v32H0z" fill="none" />
      <path fill={color} d="M30.48 6.09H32v18.29h-1.52Zm-1.52 18.29h1.52v1.52h-1.52Zm-1.53-3.05h1.53v1.52h-1.53Zm0-9.14h1.53v4.57h-1.53Zm0-4.57h1.53v1.52h-1.53Zm0 16.76h-1.52v1.52h-4.57v-1.52H10.67v1.52H6.1v-1.52H4.58v1.52H3.05v1.53h25.91V25.9h-1.53zm-1.52-7.62h1.52v1.52h-1.52Zm0-6.1h1.52v1.53h-1.52Z" />
      <path fill={color} d="M24.38 22.85h1.53v1.53h-1.53Zm-1.52-6.09h-1.52v-4.57h1.52v-1.53h3.05V9.14H6.1v1.52h3.05v1.53h1.52v4.57H9.15v1.52H6.1v1.53h19.81v-1.53h-3.05Zm-3.05-1.53h-7.62v-4.57h7.62Z" />
      <path fill={color} d="M22.86 12.19h3.05v4.57h-3.05Zm-6.09 0h1.52v1.52h-1.52Zm-3.05 0h1.52v1.52h-1.52Zm-6.1 9.14h16.76v1.52H7.62ZM6.1 22.85h1.52v1.53H6.1Zm0-10.66h3.05v4.57H6.1Zm-1.52 4.57H6.1v1.52H4.58Zm0-6.1H6.1v1.53H4.58ZM3.05 21.33h1.53v1.52H3.05Zm0-9.14h1.53v4.57H3.05Zm0-4.57h1.53v1.52H3.05ZM1.53 4.57h28.95v1.52H1.53Zm0 19.81h1.52v1.52H1.53ZM0 6.09h1.53v18.29H0Z" />
    </svg>

  )
}

export function PixelCD({ size = 24, color = '#91C9AD' }: { size?: number; color?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill={color} d="M15 10V9h-1V8h-4v1H9v1H8v4h1v1h1v1h4v-1h1v-1h1v-4Zm-1 3h-1v1h-2v-1h-1v-2h1v-1h2v1h1Z" />
      <path fill={color} d="M12 4v2H9v1H8v1H7v1H6v3H4v-2h1V8h1V7h1V6h1V5h2V4z" />
      <path fill={color} d="M22 9V7h-1V5h-1V4h-1V3h-2V2h-2V1H9v1H7v1H5v1H4v1H3v2H2v2H1v6h1v2h1v2h1v1h1v1h2v1h2v1h6v-1h2v-1h2v-1h1v-1h1v-2h1v-2h1V9Zm-1 6h-1v2h-1v1h-1v1h-1v1h-2v1H9v-1H7v-1H6v-1H5v-1H4v-2H3V9h1V7h1V6h1V5h1V4h2V3h6v1h2v1h1v1h1v1h1v2h1Z" />
    </svg>

  )
}

export function PixelNote({ size = 16, color = '#F2C66D' }: { size?: number; color?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill={color} d="M21 1v1h-3v1h-3v1h-4v1H8v1H6v10H3v1H2v1H1v3h1v1h1v1h4v-1h1v-1h1V11h2v-1h4V9h3V8h2v5h-3v1h-1v1h-1v3h1v1h1v1h4v-1h1v-1h1V1zM3 21v-3h4v3zM18 6v1h-3v1h-4v1H8V7h3V6h4V5h3V4h3v2zm-1 12v-3h4v3z" />
    </svg>

  )
}

export function PixelStar({ size = 12, color = '#F2C66D', filled = true }: { size?: number; color?: string; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" className="pixel-art" style={{ imageRendering: 'pixelated' }}>
      <polygon
        points="6,1 7.5,4.5 11,5 8.5,7.5 9,11 6,9.5 3,11 3.5,7.5 1,5 4.5,4.5"
        fill={filled ? color : 'transparent'}
        stroke={color}
        strokeWidth="0.8"
      />
    </svg>
  )
}

export function PixelHeart({ size = 12, color = '#F2C66D', filled = true }: { size?: number; color?: string; filled?: boolean }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size}>
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill={color} d="M13 22h-2v-2h2zm-2-2H9v-2h2zm4 0h-2v-2h2zm-6-2H7v-2h2zm8 0h-2v-2h2zM7 16H5v-2h2zm12 0h-2v-2h2zM5 14H3v-2h2zm16 0h-2v-2h2zM3 12H1V6h2zm20 0h-2V6h2zM13 8h-2V6h2zM5 6H3V4h2zm6 0H9V4h2zm4 0h-2V4h2zm6 0h-2V4h2zM9 4H5V2h4zm10 0h-4V2h4z" />
    </svg>
  )
}