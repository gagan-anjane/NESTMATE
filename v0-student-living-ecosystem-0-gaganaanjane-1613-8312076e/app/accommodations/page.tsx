import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import { AccommodationFilters } from '@/components/accommodations/filters'
import { AccommodationGrid } from '@/components/accommodations/grid'
import { AccommodationSearch } from '@/components/accommodations/search'
import { LandingHeader } from '@/components/landing/header'
import { Skeleton } from '@/components/ui/skeleton'

interface SearchParams {
  q?: string
  type?: string
  city?: string
  minPrice?: string
  maxPrice?: string
  gender?: string
  amenities?: string
}

export default async function AccommodationsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <LandingHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Find Your Perfect Stay</h1>
          <p className="text-muted-foreground">
            Browse verified PGs, hostels, and apartments near your college
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-72 shrink-0">
            <AccommodationFilters />
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            <AccommodationSearch />
            <Suspense fallback={<AccommodationGridSkeleton />}>
              <AccommodationGridWrapper searchParams={params} />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  )
}

async function AccommodationGridWrapper({ searchParams }: { searchParams: SearchParams }) {
  const supabase = await createClient()
  
  let query = supabase
    .from('accommodations')
    .select(`
      *,
      owner:profiles!owner_id(id, full_name, avatar_url, is_verified)
    `)
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  if (searchParams.q) {
    query = query.or(`title.ilike.%${searchParams.q}%,description.ilike.%${searchParams.q}%,locality.ilike.%${searchParams.q}%`)
  }
  if (searchParams.type) {
    query = query.eq('type', searchParams.type)
  }
  if (searchParams.city) {
    query = query.ilike('city', `%${searchParams.city}%`)
  }
  if (searchParams.minPrice) {
    query = query.gte('price', parseInt(searchParams.minPrice))
  }
  if (searchParams.maxPrice) {
    query = query.lte('price', parseInt(searchParams.maxPrice))
  }
  if (searchParams.gender && searchParams.gender !== 'any') {
    query = query.eq('gender_preference', searchParams.gender)
  }

  const { data: accommodations, error } = await query.limit(20)

  if (error) {
    console.error('Error fetching accommodations:', error)
    return <div className="text-center text-muted-foreground py-8">Error loading accommodations</div>
  }

  return <AccommodationGrid accommodations={accommodations || []} />
}

function AccommodationGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="rounded-xl border border-border overflow-hidden">
          <Skeleton className="h-48 w-full" />
          <div className="p-4 space-y-3">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-full" />
          </div>
        </div>
      ))}
    </div>
  )
}
