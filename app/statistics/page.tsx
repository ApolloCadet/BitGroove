"use client";

import StatCard from "@/components/statCard"
import { useAppData } from "@/components/appDataProvider";
import { PixelNote, PixelStar, PixelVinyl } from "@/icons"
import { useMemo } from "react"
const getMonthName = (month: string) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  // return month
  return months[parseInt(month, 10) - 1]
}
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export default function Statistics() {
  const { albums, loading, error } = useAppData();

  const total = albums.length
  const totalSpent = albums.reduce((s, a) => s + a.purchasePrice, 0)
  const avgRating = albums.length ? (albums.reduce((s, a) => s + a.rating, 0) / albums.length).toFixed(1) : '0'

  const artistCounts = Object.entries(albums.reduce<Record<string, number>>((acc, a) => ({ ...acc, [a.artist]: (acc[a.artist] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).slice(0, 6)
  const topArtist = artistCounts[0]?.[0] ?? 'N/A'

  const formatDist = [
    { name: 'Vinyl', value: albums.filter(a => a.format === 'vinyl').length, color: '#E87575' },
    { name: 'CD', value: albums.filter(a => a.format === 'cd').length, color: '#91C9AD' },
    { name: 'Cassette', value: albums.filter(a => a.format === 'cassette').length, color: '#F4A987' },
  ]

  const monthData = useMemo(() => {
    const counts: Record<string, number> = {}
    albums.forEach(a => { const m = a.addedDate.slice(0, 7); counts[m] = (counts[m] || 0) + 1 })
    return Object.entries(counts).sort().slice(-8).map(([m, c]) => ({ month: `${getMonthName(m.slice(5))} ${m.slice(0, 4)}`, count: c }))
  }, [albums])

  if (loading) return <p style={{ padding: 28, color: '#A69BC8' }}>LOADING COLLECTION STATISTICS…</p>;
  if (error) return <p role="alert" style={{ padding: 28, color: '#E87575' }}>Could not load collection statistics: {error}</p>;

  return (
    <div style={{ padding: '24px 28px 40px' }}>
      {/* Top stats */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
        <StatCard label="Albums Owned" value={total} color="#F2C66D" icon={<PixelVinyl size={24} color="#F2C66D" />} />
        <StatCard label="Top Artist" value={topArtist.split(' ').slice(-1)[0]} sub={topArtist} color="#A69BC8" icon={<PixelNote size={22} color="#A69BC8" />} />
        <StatCard label="Total Spent" value={`$${totalSpent}`} color="#91C9AD" icon={<span style={{ fontSize: 22, color: '#91C9AD' }}><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32">
          <path d="M0 0h32v32H0z" fill="none" />
          <path fill="currentColor" d="M30.47 6.1H32v1.52h-1.53Zm-1.52 9.14v1.52h-1.52v1.53h1.52v1.52h-1.52v1.52h1.52v1.53h-1.52v1.52h3.04V12.19h-1.52v1.52h-1.52v1.53zM25.9 4.57h4.57V6.1H25.9Zm0 3.05v1.52h1.53v1.53h1.52V9.14h1.52V7.62zm4.57-4.57V1.52h-1.52V0h-1.52v1.52H25.9v1.53zm-6.09 9.14h3.05v1.52h-3.05Z" />
          <path fill="currentColor" d="M10.66 15.24h3.05v1.52h1.53v1.53h3.04v1.52h-3.04v1.52h3.04v1.53h-3.04v1.52h3.04v1.53h-3.04v1.52h3.04v1.52h3.05v-1.52h3.05v-1.52h3.05v-1.53h-3.05v-1.52h3.05v-1.53h-3.05v-1.52h3.05v-1.52h-3.05v-1.53h3.05v-1.52h-3.05v-1.53h-3.05v-1.52h-3.05v-1.52h-3.04V9.14h-3.05v1.53H9.14v1.52H6.09v1.52h4.57zM24.38 3.05h1.52v1.52h-1.52Zm-3.05 4.57h3.05v1.52h-3.05ZM18.28 6.1h3.05v1.52h-3.05Zm-3.04 1.52h3.04v1.52h-3.04Z" />
          <path fill="currentColor" d="M15.24 28.95h3.04v1.53h-3.04ZM13.71 4.57h1.53V6.1h-1.53Z" />
          <path fill="currentColor" d="M13.71 28.95h1.53v-1.52h-1.53v-1.52h1.53v-1.53h-1.53v-1.52h1.53v-1.53h-1.53v-1.52h1.53v-1.52h-3.05v1.52H9.14v1.52h3.05v1.53H9.14v1.52h3.05v1.53H9.14v1.52h3.05v1.52H9.14v1.53h3.05V32h3.05v-1.52h-1.53zM10.66 0h3.05v1.52h-3.05Zm0 6.1h3.05v1.52h-3.05Zm0-3.05h3.05v1.52h-3.05ZM9.14 1.52h1.52v1.53H9.14ZM6.09 27.43h3.05v1.52H6.09Zm0-9.14h3.05v1.52H6.09Zm0 6.09h3.05v1.53H6.09Zm0-3.05h3.05v1.53H6.09Zm0-15.23h1.53v1.52H6.09ZM3.04 25.91h3.05v1.52H3.04Zm0-3.05h3.05v1.52H3.04Zm0-3.05h3.05v1.52H3.04Zm0-3.05h3.05v1.53H3.04Zm0-3.05h3.05v1.53H3.04ZM1.52 7.62v1.52h1.52v1.53h1.53V9.14h1.52V7.62zm4.57-4.57V1.52H4.57V0H3.04v1.52H1.52v1.53zM3.04 24.38H1.52v-1.52h1.52v-1.53H1.52v-1.52h1.52v-1.52H1.52v-1.53h1.52v-1.52H0v10.67h3.04zM1.52 4.57h4.57V6.1H1.52ZM0 3.05h1.52v1.52H0Z" />
        </svg>
        </span>} />
        <StatCard label="Avg Rating" value={`${avgRating}★`} color="#F4A987" icon={<PixelStar size={22} color="#F4A987" />} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))', gap: 20, marginBottom: 20 }}>
        {/* Donut chart */}
        <div className="card-pixel" style={{ background: '#2a2845', padding: '20px 22px' }}>
          <div style={{ fontFamily: 'Press Start 2P', fontSize: 9, color: '#F2C66D', marginBottom: 16 }}>FORMAT DISTRIBUTION</div>
          <div className="flex items-center gap-8">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={formatDist} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" strokeWidth={0}>
                  {formatDist.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#39365B', border: '2px solid rgba(166,155,200,0.3)', color: '#FFF2D5', fontFamily: 'Outfit', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {formatDist.map(d => (
                <div key={d.name}>
                  <div className="flex items-center justify-between" style={{ marginBottom: 4 }}>
                    <div className="flex items-center gap-2">
                      <div style={{ width: 10, height: 10, background: d.color }} />
                      <span style={{ fontSize: 13, color: '#A69BC8' }}>{d.name}</span>
                    </div>
                    <span style={{ fontSize: 13, color: '#FFF2D5', fontWeight: 700 }}>{d.value}</span>
                  </div>
                  <div style={{ height: 4, background: 'rgba(166,155,200,0.1)', position: 'relative' }}>
                    <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${total ? (d.value / total) * 100 : 0}%`, background: d.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly acquisitions bar chart */}
        <div className="card-pixel" style={{ background: '#2a2845', padding: '20px 22px' }}>
          <div style={{ fontFamily: 'Press Start 2P', fontSize: 9, color: '#F2C66D', marginBottom: 16 }}>ALBUMS BY MONTH</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={monthData} barSize={18} margin={{ top: 0, right: 0, left: 8, bottom: 0 }}>
              <XAxis dataKey="month" angle={-45} height={50} interval={0} tick={{ fill: '#A69BC8', fontSize: 10, fontFamily: 'Space Mono', textAnchor: 'end' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#A69BC8', fontSize: 10 }} axisLine={false} tickLine={false} width={20} />
              <Tooltip contentStyle={{ background: '#39365B', border: '2px solid rgba(166,155,200,0.3)', color: '#FFF2D5', fontFamily: 'Outfit', fontSize: 12 }} cursor={{ fill: 'rgba(166,155,200,0.07)' }} />
              <Bar dataKey="count" fill="#E87575" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top artists */}
      <div className="card-pixel" style={{ background: '#2a2845', padding: '20px 22px' }}>
        <div style={{ fontFamily: 'Press Start 2P', fontSize: 9, color: '#F2C66D', marginBottom: 16 }}>TOP ARTISTS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {artistCounts.map(([artist, count], i) => (
            <div key={artist} className="flex items-center gap-3">
              <span style={{ fontFamily: 'Space Mono', fontSize: 11, color: '#A69BC8', width: 20 }}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{ fontSize: 14, color: '#FFF2D5', flex: 1 }}>{artist}</span>
              <div style={{ width: 140, height: 8, background: 'rgba(166,155,200,0.1)', position: 'relative' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${(count / artistCounts[0][1]) * 100}%`, background: ['#E87575', '#91C9AD', '#F4A987', '#A69BC8', '#F2C66D', '#E87575'][i] }} />
              </div>
              <span style={{ fontFamily: 'Space Mono', fontSize: 11, color: '#A69BC8', width: 16, textAlign: 'right' }}>{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
