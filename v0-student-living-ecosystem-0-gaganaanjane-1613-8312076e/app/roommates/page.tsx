import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import { LandingHeader } from '@/components/landing/header'
import { RoommateGrid } from '@/components/roommates/grid'
import { RoommateFilters } from '@/components/roommates/filters'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { UserPlus } from 'lucide-react'

interface SearchParams {
  budget_min?: string
  budget_max?: string
  sleep?: string
  cleanliness?: string
  location?: string
}

export default async function RoommatesPage({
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
            <h1 className="text-3xl font-bold text-foreground mb-2">Find Compatible Roommates</h1>
            <p className="text-muted-foreground">
              AI-powered matching based on lifestyle, habits, and preferences
            </p>
          </div>
          <Button asChild>
            <Link href="/roommates/preferences">
              <UserPlus className="h-4 w-4 mr-2" />
              Create Your Profile
            </Link>
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-72 shrink-0">
            <RoommateFilters />
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            <Suspense fallback={<RoommateGridSkeleton />}>
              <RoommateGridWrapper searchParams={params} />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  )
}

async function RoommateGridWrapper({ searchParams }: { searchParams: SearchParams }) {
  const supabase = await createClient()

  let query = supabase
    .from('roommate_preferences')
    .select(`
      *,
      user:profiles!user_id(id, full_name, avatar_url, college, graduation_year, bio, is_verified)
    `)
    .eq('looking_for_roommate', true)
    .order('created_at', { ascending: false })

  if (searchParams.budget_min) {
    query = query.gte('budget_max', parseInt(searchParams.budget_min))
  }
  if (searchParams.budget_max) {
    query = query.lte('budget_min', parseInt(searchParams.budget_max))
  }
  if (searchParams.sleep) {
    query = query.eq('sleep_schedule', searchParams.sleep)
  }
  if (searchParams.cleanliness) {
    query = query.gte('cleanliness_level', parseInt(searchParams.cleanliness))
  }
  if (searchParams.location) {
    query = query.ilike('preferred_location', `%${searchParams.location}%`)
  }

  const { data: preferences, error } = await query.limit(20)

  if (error) {
    console.error('Error fetching roommate preferences:', error)
    return <div className="text-center text-muted-foreground py-8">Error loading roommates</div>
  }

  return <RoommateGrid preferences={preferences || []} />
}

function RoommateGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="rounded-xl border border-border p-6">
          <div className="flex items-start gap-4">
            <Skeleton className="h-16 w-16 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-1/2" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      ))}
    </div>
  )
}
