'use client'

import React from 'react'

export default function TextList({ texts = [] }) {
  return (
    <div className="p-4">
      <ul className="space-y-3">
        {texts.map((t) => (
          <li key={t.id} className="bg-surface2 p-3 rounded-lg">
            <div className="font-medium">{t.title}</div>
            <div className="text-xs text-inkFaint">Nível {t.level} — {t.category}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
