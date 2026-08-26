'use client'

import React from 'react'

export default function ResultScreen({ score, total }) {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h3 className="text-xl font-display mb-2">Resultado</h3>
      <p className="text-inkDim">Você acertou {score} de {total}</p>
    </div>
  )
}
