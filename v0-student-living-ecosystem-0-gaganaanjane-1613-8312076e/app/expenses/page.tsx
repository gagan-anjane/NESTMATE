import { Suspense } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { LandingHeader } from '@/components/landing/header'
import { ExpenseGroupCard } from '@/components/expenses/group-card'
import { ExpenseSummary } from '@/components/expenses/summary'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Plus, Wallet } from 'lucide-react'

export default async function ExpensesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <LandingHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Expense Management</h1>
            <p className="text-muted-foreground">
              Split bills, track expenses, and settle up with roommates
            </p>
          </div>
          <Button asChild>
            <Link href="/expenses/new-group">
              <Plus className="h-4 w-4 mr-2" />
              Create Group
            </Link>
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Suspense fallback={<GroupsSkeleton />}>
              <ExpenseGroupsWrapper userId={user.id} />
            </Suspense>
          </div>

          {/* Sidebar */}
          <div>
            <Suspense fallback={<SummarySkeleton />}>
              <ExpenseSummaryWrapper userId={user.id} />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  )
}

async function ExpenseGroupsWrapper({ userId }: { userId: string }) {
  const supabase = await createClient()

  // Get groups where user is a member or creator
  const { data: memberGroups } = await supabase
    .from('expense_group_members')
    .select('group_id')
    .eq('user_id', userId)

  const groupIds = memberGroups?.map(m => m.group_id) || []

  const { data: groups, error } = await supabase
    .from('expense_groups')
    .select(`
      *,
      creator:profiles!created_by(id, full_name, avatar_url),
      members:expense_group_members(
        user:profiles!user_id(id, full_name, avatar_url)
      )
    `)
    .or(`created_by.eq.${userId},id.in.(${groupIds.join(',')})`)
    .order('created_at', { ascending: false })

  if (error || !groups || groups.length === 0) {
    return (
      <div className="text-center py-16 border border-dashed border-border rounded-xl">
        <Wallet className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium text-foreground mb-2">No expense groups yet</h3>
        <p className="text-muted-foreground mb-4">
          Create a group to start splitting expenses with your roommates
        </p>
        <Button asChild>
          <Link href="/expenses/new-group">
            <Plus className="h-4 w-4 mr-2" />
            Create Your First Group
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-foreground">Your Groups</h2>
      <div className="grid gap-4">
        {groups.map((group) => (
          <ExpenseGroupCard key={group.id} group={group} />
        ))}
      </div>
    </div>
  )
}

async function ExpenseSummaryWrapper({ userId }: { userId: string }) {
  const supabase = await createClient()

  // Get all expense splits for this user
  const { data: splits } = await supabase
    .from('expense_splits')
    .select(`
      *,
      expense:expenses(
        title,
        amount,
        paid_by,
        payer:profiles!paid_by(full_name)
      )
    `)
    .eq('user_id', userId)
    .eq('is_settled', false)

  // Calculate balances
  let youOwe = 0
  let youAreOwed = 0

  splits?.forEach(split => {
    if (split.expense?.paid_by === userId) {
      // You paid, others owe you
      youAreOwed += Number(split.expense.amount) - Number(split.amount)
    } else {
      // Someone else paid, you owe them
      youOwe += Number(split.amount)
    }
  })

  return <ExpenseSummary youOwe={youOwe} youAreOwed={youAreOwed} />
}

function GroupsSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-6 w-32" />
      {Array.from({ length: 3 }).map((_, i) => (
        <Skeleton key={i} className="h-32 w-full rounded-xl" />
      ))}
    </div>
  )
}

function SummarySkeleton() {
  return <Skeleton className="h-64 w-full rounded-xl" />
}
