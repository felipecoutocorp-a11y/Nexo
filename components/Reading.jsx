'use client'

import React from 'react'

export default function Reading({ text }) {
  if (!text) return null
  return (
    <article className="p-6 max-w-3xl mx-auto bg-surface2 rounded-lg">
      <h2 className="text-xl font-display mb-3">{text.title}</h2>
      <p className="text-inkDim mb-4">{text.body}</p>
    </article>
  )
}
