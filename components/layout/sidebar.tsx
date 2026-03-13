'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard, ShoppingCart, Package, FolderOpen, Users,
  BarChart2, Tag, MessageSquare, BookOpen, Bell, Settings,
  Zap, TrendingUp, LogOut, X
} from 'lucide-react'
import { supabase } from '@/lib/supabase'

const nav = [
  { href: '/dashboard',      icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/orders',         icon: ShoppingCart,    label: 'Orders',   badge: 16 },
  { href: '/products',       icon: Package,         label: 'Products' },
  { href: '/categories',     icon: FolderOpen,      label: 'Categories' },
  { href: '/customers',      icon: Users,           label: 'Customers' },
  { href: '/reports',        icon: BarChart2,       label: 'Reports' },
  { href: '/coupons',        icon: Tag,             label: 'Coupons' },
  { href: '/inbox',          icon: MessageSquare,   label: 'Inbox' },
]

const info = [
  { href: '/knowledge-base', icon: BookOpen, label: 'Knowledge Base' },
  { href: '/product-updates',icon: Bell,     label: 'Product Updates' },
]

const settings = [
  { href: '/settings', icon: Settings, label: 'Personal Settings' },
]

interface Props { open: boolean; onClose: () => void }

export function Sidebar({ open, onClose }: Props) {
  const pathname = usePathname()
  const router = useRouter()

  const active = (href: string) => pathname.startsWith(href)

  const logout = async () => {
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  return (
    <>
      {/* mobile overlay */}
      <div className={`overlay ${open ? 'show' : ''}`} onClick={onClose} />

      <aside className={`sidebar ${open ? 'open' : ''}`}>
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">fastcart</span>
          </div>
          <button onClick={onClose} className="text-white/40 hover:text-white lg:hidden">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
          {nav.map(item => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`sidebar-link ${active(item.href) ? 'active' : ''}`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
              {item.badge && <span className="badge">{item.badge}</span>}
            </Link>
          ))}

          <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest px-3 pt-4 pb-1">
            Other Info
          </p>
          {info.map(item => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`sidebar-link ${active(item.href) ? 'active' : ''}`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          ))}

          <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest px-3 pt-4 pb-1">
            Settings
          </p>
          {settings.map(item => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`sidebar-link ${active(item.href) ? 'active' : ''}`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Grow Business Card */}
        <div className="grow-card">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4" />
            <span className="font-bold text-sm">Grow Business</span>
          </div>
          <p className="text-white/70 text-xs mb-3">Explore our marketing solutions</p>
          <button className="bg-white text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-lg">
            Read More
          </button>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-3 text-white/50 hover:text-white hover:bg-white/5 text-sm transition-colors w-full border-t border-white/10"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </aside>
    </>
  )
}
