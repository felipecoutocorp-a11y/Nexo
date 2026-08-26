'use client'

import React from 'react'
import Link from 'next/link'

export default function BottomNav() {
  return (
    <nav className="bg-surface2 border-t border-stroke py-2 px-4">
      <div className="max-w-5xl mx-auto flex items-center justify-around text-sm text-inkDim">
        <Link href="/">Início</Link>
        <Link href="/levels">Níveis</Link>
        <Link href="/explore">Explorar</Link>
        <Link href="/profile">Perfil</Link>
      </div>
    </nav>
  )
}
