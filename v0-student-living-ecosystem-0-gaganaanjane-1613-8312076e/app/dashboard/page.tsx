import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { DashboardHeader } from '@/components/dashboard/header'
import { DashboardSidebar } from '@/components/dashboard/sidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Home,
  Users,
  Wallet,
  ShoppingBag,
  ArrowRight,
  TrendingUp,
  Eye,
  Heart,
  Plus,
} from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // Get user's listings count
  const { count: accommodationsCount } = await supabase
    .from('accommodations')
    .select('*', { count: 'exact', head: true })
    .eq('owner_id', user.id)

  const { count: marketplaceCount } = await supabase
    .from('marketplace_items')
    .select('*', { count: 'exact', head: true })
    .eq('seller_id', user.id)

  // Get expense groups count
  const { count: groupsCount } = await supabase
    .from('expense_group_members')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)

  // Get recent activities
  const { data: recentAccommodations } = await supabase
    .from('accommodations')
    .select('id, title, price, views_count, created_at')
    .order('created_at', { ascending: false })
    .limit(3)

  const { data: recentItems } = await supabase
    .from('marketplace_items')
    .select('id, title, price, views_count, created_at')
    .order('created_at', { ascending: false })
    .limit(3)

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={profile} />
      <div className="flex">
        <DashboardSidebar />
        <main className="flex-1 p-6 lg:p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Welcome back, {profile?.full_name?.split(' ')[0] || 'Student'}!
            </h1>
            <p className="text-muted-foreground">
              Here&apos;s what&apos;s happening with your account today.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard
              title="Listings"
              value={accommodationsCount || 0}
              icon={<Home className="h-5 w-5" />}
              href="/dashboard/listings"
            />
            <StatCard
              title="Items for Sale"
              value={marketplaceCount || 0}
              icon={<ShoppingBag className="h-5 w-5" />}
              href="/dashboard/items"
            />
            <StatCard
              title="Expense Groups"
              value={groupsCount || 0}
              icon={<Wallet className="h-5 w-5" />}
              href="/expenses"
            />
            <StatCard
              title="Saved Items"
              value={0}
              icon={<Heart className="h-5 w-5" />}
              href="/dashboard/saved"
            />
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <QuickActionCard
              title="List a Room"
              description="Post your accommodation"
              icon={<Home className="h-6 w-6" />}
              href="/dashboard/listings/new"
              color="bg-blue-500"
            />
            <QuickActionCard
              title="Find Roommate"
              description="Update your preferences"
              icon={<Users className="h-6 w-6" />}
              href="/roommates/preferences"
              color="bg-green-500"
            />
            <QuickActionCard
              title="Add Expense"
              description="Split a new bill"
              icon={<Wallet className="h-6 w-6" />}
              href="/expenses"
              color="bg-orange-500"
            />
            <QuickActionCard
              title="Sell Item"
              description="List something for sale"
              icon={<ShoppingBag className="h-6 w-6" />}
              href="/marketplace/sell"
              color="bg-purple-500"
            />
          </div>

          {/* Recent Activity */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Accommodations */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Recent Listings</CardTitle>
                  <CardDescription>Latest room listings on the platform</CardDescription>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/accommodations">
                    View all
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                {recentAccommodations && recentAccommodations.length > 0 ? (
                  <div className="space-y-4">
                    {recentAccommodations.map((acc) => (
                      <Link
                        key={acc.id}
                        href={`/accommodations/${acc.id}`}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Home className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-sm text-foreground line-clamp-1">
                              {acc.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              ₹{acc.price.toLocaleString()}/month
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Eye className="h-3 w-3" />
                          {acc.views_count}
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Home className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No recent listings</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Marketplace Items */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Recent Items</CardTitle>
                  <CardDescription>Latest items in the marketplace</CardDescription>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/marketplace">
                    View all
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                {recentItems && recentItems.length > 0 ? (
                  <div className="space-y-4">
                    {recentItems.map((item) => (
                      <Link
                        key={item.id}
                        href={`/marketplace/${item.id}`}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <ShoppingBag className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-sm text-foreground line-clamp-1">
                              {item.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              ₹{Number(item.price).toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Eye className="h-3 w-3" />
                          {item.views_count}
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <ShoppingBag className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No recent items</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  icon,
  href,
}: {
  title: string
  value: number
  icon: React.ReactNode
  href: string
}) {
  return (
    <Link href={href}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              {icon}
            </div>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className="text-sm text-muted-foreground">{title}</p>
        </CardContent>
      </Card>
    </Link>
  )
}

function QuickActionCard({
  title,
  description,
  icon,
  href,
  color,
}: {
  title: string
  description: string
  icon: React.ReactNode
  href: string
  color: string
}) {
  return (
    <Link href={href}>
      <Card className="hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer group">
        <CardContent className="p-4">
          <div className={`h-12 w-12 rounded-xl ${color} text-white flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
            {icon}
          </div>
          <h3 className="font-semibold text-foreground mb-1">{title}</h3>
          <p className="text-xs text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </Link>
  )
}
