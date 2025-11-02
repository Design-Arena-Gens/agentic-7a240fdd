"use client"

import { useId } from 'react'

export default function Logo() {
  const gradId = useId().replace(/:/g, '')
  const shadowId = useId().replace(/:/g, '')

  return (
    <div className="w-full flex flex-col items-center">
      <svg
        id="landzone-logo"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 600"
        className="w-full max-w-4xl h-auto drop-shadow-glow"
        role="img"
        aria-label="LandZone Minecraft Logo"
      >
        <defs>
          <linearGradient id={`grad-${gradId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9ef3c2" />
            <stop offset="50%" stopColor="#4db86f" />
            <stop offset="100%" stopColor="#2d7142" />
          </linearGradient>

          <filter id={`shadow-${shadowId}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#2d7142" floodOpacity="0.35" />
          </filter>
        </defs>

        <rect x="0" y="0" width="1200" height="600" fill="transparent" />

        {/* Isometric cube (Minecraft vibez) */}
        <g transform="translate(150,210) scale(1.1)" filter={`url(#shadow-${shadowId})`}>
          <polygon points="150,0 300,75 150,150 0,75" fill="#3b9457" />
          <polygon points="150,150 300,75 300,225 150,300" fill="#2d7142" />
          <polygon points="150,150 0,75 0,225 150,300" fill="#4db86f" />
          {/* Pixel highlights */}
          <rect x="250" y="105" width="20" height="20" fill="#6bc489" opacity="0.6" />
          <rect x="210" y="90" width="12" height="12" fill="#8fd3a6" opacity="0.8" />
          <rect x="60" y="210" width="14" height="14" fill="#6bc489" opacity="0.7" />
        </g>

        {/* Text with 3D extrusion */}
        <g transform="translate(420,230)">
          {/* Extrusion */}
          <text x="6" y="96" fontSize="120" fontWeight="900" fill="#0f2616" opacity="0.55">
            LANDZONE
          </text>
          {/* Main fill */}
          <text x="0" y="90" fontSize="120" fontWeight="900" fill={`url(#grad-${gradId})`}>
            LANDZONE
          </text>
          {/* Stroke outline */}
          <text x="0" y="90" fontSize="120" fontWeight="900" fill="none" stroke="#b5e1c4" strokeWidth="3">
            LANDZONE
          </text>
          {/* Subline */}
          <g transform="translate(6,140)">
            <rect x="0" y="0" width="335" height="10" fill="#6bc489" rx="5" />
            <text x="350" y="10" fontSize="32" fontWeight="800" fill="#d9f0e1">
              MINECRAFT SZERVER
            </text>
          </g>
        </g>

        {/* Ambient particles */}
        <g opacity="0.35">
          {Array.from({ length: 24 }).map((_, i) => {
            const x = (i * 47) % 1100
            const y = (i * 89) % 520
            const r = (i % 3) + 2
            return <circle key={i} cx={80 + x} cy={40 + y} r={r} fill="#6bc489" />
          })}
        </g>
      </svg>
    </div>
  )
}
