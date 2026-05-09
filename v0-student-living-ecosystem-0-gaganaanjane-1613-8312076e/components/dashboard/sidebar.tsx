'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Home,
  Users,
  Wallet,
  ShoppingBag,
  Heart,
  MessageCircle,
  Settings,
  Search,
} from 'lucide-react'

const sidebarLinks = [
  {
    title: 'Overview',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Find Rooms',
    href: '/accommodations',
    icon: Search,
  },
  {
    title: 'My Listings',
    href: '/dashboard/listings',
    icon: Home,
  },
  {
    title: 'Find Roommates',
    href: '/roommates',
    icon: Users,
  },
  {
    title: 'Expenses',
    href: '/expenses',
    icon: Wallet,
  },
  {
    title: 'Marketplace',
    href: '/marketplace',
    icon: ShoppingBag,
  },
  {
    title: 'Saved',
    href: '/dashboard/saved',
    icon: Heart,
  },
  {
    title: 'Messages',
    href: '/dashboard/messages',
    icon: MessageCircle,
  },
  {
    title: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-border bg-card min-h-[calc(100vh-4rem)]">
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href || 
              (link.href !== '/dashboard' && pathname.startsWith(link.href))
            
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  <link.icon className="h-5 w-5" />
                  {link.title}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Help Section */}
      <div className="p-4 border-t border-border">
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
          <h4 className="font-semibold text-sm text-foreground mb-1">Need Help?</h4>
          <p className="text-xs text-muted-foreground mb-3">
            Check our help center for guides and FAQs
          </p>
          <Link
            href="/help"
            className="text-xs font-medium text-primary hover:underline"
          >
            Visit Help Center
          </Link>
        </div>
      </div>
    </aside>
  )
}
