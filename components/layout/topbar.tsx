'use client'
import { Menu, Search, Bell, ChevronDown } from 'lucide-react'
import { useCurrentUser } from '@/lib/queries'
import { initials } from '@/lib/utils'
import { useState } from 'react'

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const { data: user } = useCurrentUser()
  const name = user?.profile ? `${user.profile.first_name} ${user.profile.last_name}` : 'Admin'

  return (
    <header className="topbar">
      <div className="flex items-center gap-3">
        <button onClick={onMenu} className="lg:hidden p-2 rounded-lg hover:bg-gray-100">
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input placeholder="Search..." className="pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg w-60 focus:outline-none focus:border-blue-500" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="relative p-2 rounded-lg hover:bg-gray-100">
          <Bell className="w-5 h-5 text-gray-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full" />
        </button>
        <div className="flex items-center gap-2 pl-2 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
            {initials(name)}
          </div>
          <span className="text-sm font-medium hidden md:block">{name}</span>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </header>
  )
}
