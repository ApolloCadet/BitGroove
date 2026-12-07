"use client";

import { JSX } from "react";

// ─── Mobile Nav ───────────────────────────────────────────────────────────────

type Page = 'dashboard' | 'collection' | 'discover' | 'wishlist' | 'statistics' | 'settings'

export const NAV_ITEMS: { id: Page; label: string; icon: string | JSX.Element; href: string }[] = [
  {
    id: 'dashboard', label: 'Dashboard', href: "/", icon: <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="M8 20H4v-2H2v-8h6zm14-2h-2v2H10V10h12zM20 6h2v2H2V6h2V4h16z" />
    </svg>
  },
  {
    id: 'collection', label: 'My Collection', href: "/collection", icon: <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32">
      <path d="M0 0h32v32H0z" fill="none" />
      <path fill="currentColor" d="M30.48 12.185H32v7.62h-1.52Zm-1.52 7.62h1.52v3.05h-1.52Zm0-10.66h1.52v3.04h-1.52Zm-1.53 13.71h1.53v1.52h-1.53Zm0-10.67h1.53v1.53h-1.53Zm0-4.57h1.53v1.53h-1.53Zm-1.52 3.05h1.52v1.52h-1.52Z" />
      <path fill="currentColor" d="M24.38 18.285h1.53v-4.57h-1.53v-6.1h3.05v-1.52h-3.05v-1.53h-1.52v22.86h1.52v-1.52h3.05v-1.53h-3.05zm-22.85 9.14h21.33v1.53H1.53Zm16.76-12.19h-3.05v1.52h-1.52v3.05h1.52v1.53h3.05v-1.53h1.52V9.145h-1.52Zm0 3.05h-1.52v-1.53h1.52Zm-3.05-10.67h3.05v1.53h-3.05Zm-3.05 1.53h3.05v1.52h-3.05Zm-3.04 1.52h3.04v1.52H9.15Zm-1.53 7.62H4.58v1.52H3.05v3.05h1.53v1.52h3.04v-1.52h1.53v-10.67H7.62Zm0 3.05H6.1v-1.53h1.52ZM1.53 3.045h21.33v1.52H1.53ZM0 4.565h1.53v22.86H0Z" />
    </svg>
  },
  {
    id: 'discover', label: 'Discover', href: "/discover", icon: <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="M22 22h-2v-2h2zm-2-2h-2v-2h2zm-6-2H6v-2h8zm4 0h-2v-2h2zM6 16H4v-2h2zm10 0h-2v-2h2zM4 14H2V6h2zm14 0h-2V6h2zM6 6H4V4h2zm10 0h-2V4h2zm-2-2H6V2h8z" />
    </svg>
  },
  {
    id: 'wishlist', label: 'Wishlist', href: "/wishlist", icon: <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="M13 22h-2v-2h2zm-2-2H9v-2h2zm4 0h-2v-2h2zm-6-2H7v-2h2zm8 0h-2v-2h2zM7 16H5v-2h2zm12 0h-2v-2h2zM5 14H3v-2h2zm16 0h-2v-2h2zM3 12H1V6h2zm20 0h-2V6h2zM13 8h-2V6h2zM5 6H3V4h2zm6 0H9V4h2zm4 0h-2V4h2zm6 0h-2V4h2zM9 4H5V2h4zm10 0h-4V2h4z" />
    </svg>
  },
  {
    id: 'statistics', label: 'Statistics', href: "/statistics", icon: <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="M2 15h2v7H2zm6-5h2v12H8zm6 4h2v8h-2zm6-4h2v12h-2zm-2-5h1v1h-1zm-1 1h1v1h-1zm-3 1h2v1h-2zm0 3h2v1h-2zm-1-2h1v2h-1zm3 0h1v2h-1zm-4-2h1v1h-1zm-1-1h1v1h-1zM8 4h2v1H8zm0-3h2v1H8zm2 1h1v2h-1zM7 2h1v2H7zm13 2h2v1h-2zm-1-2h1v2h-1zm1-1h2v1h-2zm2 1h1v2h-1zM6 6h1v1H6zM5 7h1v1H5zM4 9h1v2H4zM1 9h1v2H1zm1-1h2v1H2zm0 3h2v1H2z" />
    </svg>
  },
  {
    id: 'settings', label: 'Settings', href: "/settings", icon: <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="M4 20h3v-2h4v4h2v-4h4v2h-2v4H9v-4H7v2H2v-5h2zm18 2h-5v-2h3v-3h2zM6 11H2v2h4v4H4v-2H0V9h4V7h2zm14-2h4v6h-4v2h-2v-4h4v-2h-4V7h2zm-6 7h-4v-2h4zm-4-2H8v-4h2zm6 0h-2v-4h2zm-2-4h-4V8h4zM7 4H4v3H2V2h5zm8 0h2V2h5v5h-2V4h-3v2h-4V2h-2v4H7V4h2V0h6z" />
    </svg>
  },
]

export function MobileNav() {
  const current = "settings";
  return (
    <nav style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#1a1928', borderTop: '2px solid rgba(166,155,200,0.15)', display: 'flex', zIndex: 40 }}>
      {NAV_ITEMS.slice(0, 5).map(item => (
        <a key={item.id} href={item.href} style={{ flex: 1, padding: '10px 4px 8px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
          <span style={{ fontSize: 18, color: current === item.id ? '#F2C66D' : '#A69BC8' }}>{item.icon}</span>
          <span style={{ fontFamily: 'Press Start 2P', fontSize: 5, color: current === item.id ? '#F2C66D' : '#A69BC8' }}>{item.label.split(' ')[0].toUpperCase().slice(0, 4)}</span>
        </a>
      ))}
    </nav>
  )
}