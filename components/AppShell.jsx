'use client'

import React from 'react'
import TopBar from './TopBar'
import BottomNav from './BottomNav'

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink">
      <TopBar />
      <div className="flex-1">{children}</div>
      <BottomNav />
    </div>
  )
}
