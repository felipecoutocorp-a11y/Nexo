'use client'

import React from 'react'

export default function BottomNav() {
  return (
    <nav className="bg-surface2 border-t border-stroke py-2 px-4">
      <div className="max-w-5xl mx-auto flex items-center justify-around text-sm text-inkDim">
        <button>Início</button>
        <button>Níveis</button>
        <button>Explorar</button>
        <button>Perfil</button>
      </div>
    </nav>
  )
}
