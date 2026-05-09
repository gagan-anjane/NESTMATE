import { Suspense } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { LandingHeader } from '@/components/landing/header'
import { MarketplaceGrid } from '@/components/marketplace/grid'
import { MarketplaceFilters } from '@/components/marketplace/filters'
import { MarketplaceSearch } from '@/components/marketplace/search'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Plus } from 'lucide-react'

interface SearchParams {
  q?: string
  category?: string
  condition?: string
  minPrice?: string
  maxPrice?: string
}

export default async function MarketplacePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <LandingHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Student Marketplace</h1>
            <p className="text-muted-foreground">
              Buy and sell second-hand books, electronics, furniture, and more
            </p>
          </div>
          <Button asChild>
            <Link href="/marketplace/sell">
              <Plus className="h-4 w-4 mr-2" />
              Sell an Item
            </Link>
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-72 shrink-0">
            <MarketplaceFilters />
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            <MarketplaceSearch />
            <Suspense fallback={<MarketplaceGridSkeleton />}>
              <MarketplaceGridWrapper searchParams={params} />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  )
}

async function MarketplaceGridWrapper({ searchParams }: { searchParams: SearchParams }) {
  const supabase = await createClient()

  let query = supabase
    .from('marketplace_items')
    .select(`
      *,
      seller:profiles!seller_id(id, full_name, avatar_url, is_verified, college)
    `)
    .eq('is_active', true)
    .eq('is_sold', false)
    .order('created_at', { ascending: false })

  if (searchParams.q) {
    query = query.or(`title.ilike.%${searchParams.q}%,description.ilike.%${searchParams.q}%`)
  }
  if (searchParams.category) {
    query = query.eq('category', searchParams.category)
  }
  if (searchParams.condition) {
    query = query.eq('condition', searchParams.condition)
  }
  if (searchParams.minPrice) {
    query = query.gte('price', parseFloat(searchParams.minPrice))
  }
  if (searchParams.maxPrice) {
    query = query.lte('price', parseFloat(searchParams.maxPrice))
  }

  const { data: items, error } = await query.limit(24)

  if (error) {
    console.error('Error fetching marketplace items:', error)
    return <div className="text-center text-muted-foreground py-8">Error loading items</div>
  }

  return <MarketplaceGrid items={items || []} />
}

function MarketplaceGridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="rounded-xl border border-border overflow-hidden">
          <Skeleton className="aspect-square w-full" />
          <div className="p-3 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  )
}
