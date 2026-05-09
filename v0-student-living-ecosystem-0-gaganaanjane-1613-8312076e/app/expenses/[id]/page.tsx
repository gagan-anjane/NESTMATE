import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { LandingHeader } from '@/components/landing/header'
import { ExpenseList } from '@/components/expenses/expense-list'
import { GroupMembers } from '@/components/expenses/group-members'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronLeft, Plus, Users, Settings } from 'lucide-react'

export default async function ExpenseGroupPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: group, error } = await supabase
    .from('expense_groups')
    .select(`
      *,
      creator:profiles!created_by(id, full_name, avatar_url),
      members:expense_group_members(
        id,
        user_id,
        user:profiles!user_id(id, full_name, avatar_url, email)
      )
    `)
    .eq('id', id)
    .single()

  if (error || !group) {
    notFound()
  }

  // Get expenses for this group
  const { data: expenses } = await supabase
    .from('expenses')
    .select(`
      *,
      payer:profiles!paid_by(id, full_name, avatar_url),
      splits:expense_splits(
        id,
        user_id,
        amount,
        is_settled,
        user:profiles!user_id(id, full_name)
      )
    `)
    .eq('group_id', id)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <LandingHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/expenses">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to expenses
          </Link>
        </Button>

        {/* Group Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
              <Users className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{group.name}</h1>
              {group.description && (
                <p className="text-muted-foreground">{group.description}</p>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <Button asChild>
              <Link href={`/expenses/${id}/add`}>
                <Plus className="h-4 w-4 mr-2" />
                Add Expense
              </Link>
            </Button>
            <Button variant="outline" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Expenses List */}
          <div className="lg:col-span-2">
            <ExpenseList expenses={expenses || []} currentUserId={user.id} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <GroupMembers 
              members={group.members || []} 
              groupId={group.id}
              isCreator={group.created_by === user.id}
            />

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Group Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Expenses</span>
                  <span className="font-medium">{expenses?.length || 0}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Amount</span>
                  <span className="font-medium">
                    ₹{expenses?.reduce((sum, e) => sum + Number(e.amount), 0).toLocaleString() || 0}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Members</span>
                  <span className="font-medium">{group.members?.length || 0}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
