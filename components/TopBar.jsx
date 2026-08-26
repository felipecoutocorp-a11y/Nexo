'use client'

import React from 'react'
import Link from 'next/link'

export default function TopBar() {
  return (
    <header className="bg-surface2 border-b border-stroke py-3 px-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <img src="/logo.svg" alt="NEXO" width={36} height={36} />
          </Link>
          <Link href="/" className="font-display text-lg">NEXO</Link>
        </div>
        <div className="text-sm text-inkDim">
          <Link href="/profile">Perfil</Link>
        </div>
      </div>
    </header>
  )
}
