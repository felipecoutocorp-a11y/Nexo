'use client'

import React, { useState } from 'react'

export default function QuestionFlow({ questions = [], onComplete }) {
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)

  if (!questions.length) return null

  function answer(correct) {
    if (correct) setScore((s) => s + 1)
    const next = index + 1
    if (next >= questions.length) {
      onComplete?.(score + (correct ? 1 : 0))
    } else {
      setIndex(next)
    }
  }

  const q = questions[index]

  return (
    <div className="p-4 max-w-3xl mx-auto bg-surface2 rounded-lg">
      <div className="mb-3">Pergunta {index + 1} de {questions.length}</div>
      <div className="font-medium mb-2">{q.prompt}</div>
      <div className="space-y-2">
        {q.options.map((opt, i) => (
          <button key={i} onClick={() => answer(i === q.answer)} className="w-full text-left p-3 bg-surface rounded">
            {String.fromCharCode(65 + i)}. {opt}
          </button>
        ))}
      </div>
    </div>
  )
}
