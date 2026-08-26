'use client'

import React from 'react'

export default function TopBar() {
  return (
    <header className="bg-surface2 border-b border-stroke py-3 px-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="NEXO" width={36} height={36} />
          <span className="font-display text-lg">NEXO</span>
        </div>
        <div className="text-sm text-inkDim">Perfil</div>
      </div>
    </header>
  )
}
