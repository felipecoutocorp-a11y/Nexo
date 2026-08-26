'use client'

import React from 'react'
import Link from 'next/link'

export default function TextList({ texts = [] }) {
  return (
    <div className="p-4">
      <ul className="space-y-3">
        {texts.map((t) => (
          <li key={t.id} className="bg-surface2 p-3 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{t.title}</div>
                <div className="text-xs text-inkFaint">Nível {t.level} — {t.category}</div>
              </div>
              <Link href={`/text/${t.id}`} className="text-sm text-blue">Abrir</Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
