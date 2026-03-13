'use client'
import { useState } from 'react'
import { Sidebar } from './sidebar'
import { Topbar } from './topbar'
import { AuthGuard } from '@/components/auth-guard'

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <AuthGuard>
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="main-wrap">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="page fade-in">{children}</main>
      </div>
    </AuthGuard>
  )
}
