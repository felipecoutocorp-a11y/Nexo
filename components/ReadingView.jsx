'use client'

import React, { useState } from 'react'
import Reading from './Reading'
import QuestionFlow from './QuestionFlow'
import ResultScreen from './ResultScreen'
import { useProgress } from '../lib/progress'

export default function ReadingView({ text }) {
  const [started, setStarted] = useState(false)
  const [result, setResult] = useState(null)
  const { markCompleted } = useProgress()

  function handleStart() {
    setStarted(true)
  }

  function handleComplete(score) {
    setResult({ score, total: (text.exercises || []).length })
    markCompleted(text.id)
  }

  if (!text) return null

  return (
    <div className="max-w-3xl mx-auto">
      <Reading text={text} />

      {!started && (
        <div className="p-6">
          <button onClick={handleStart} className="px-4 py-2 bg-blue rounded text-black">Iniciar perguntas</button>
        </div>
      )}

      {started && !result && (
        <QuestionFlow questions={text.exercises || []} onComplete={handleComplete} />
      )}

      {result && <ResultScreen score={result.score} total={result.total} />}
    </div>
  )
}
