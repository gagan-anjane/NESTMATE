'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { LandingHeader } from '@/components/landing/header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ChevronLeft, Loader2, Receipt } from 'lucide-react'
import { toast } from 'sonner'
import type { Profile } from '@/lib/types'

interface GroupMember {
  id: string
  user_id: string
  user: Profile | null
}

const categories = [
  { value: 'rent', label: 'Rent' },
  { value: 'utilities', label: 'Utilities' },
  { value: 'groceries', label: 'Groceries' },
  { value: 'food', label: 'Food & Dining' },
  { value: 'transport', label: 'Transport' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'other', label: 'Other' },
]

export default function AddExpensePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id: groupId } = use(params)
  const router = useRouter()
  const supabase = createClient()

  const [loading, setLoading] = useState(false)
  const [members, setMembers] = useState<GroupMember[]>([])
  const [currentUserId, setCurrentUserId] = useState<string | null>(null)

  // Form state
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('other')
  const [description, setDescription] = useState('')
  const [selectedMembers, setSelectedMembers] = useState<string[]>([])

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }
      setCurrentUserId(user.id)

      const { data } = await supabase
        .from('expense_group_members')
        .select(`
          id,
          user_id,
          user:profiles!user_id(id, full_name, avatar_url, email)
        `)
        .eq('group_id', groupId)

      if (data) {
        setMembers(data)
        setSelectedMembers(data.map(m => m.user_id))
      }
    }
    loadData()
  }, [groupId, router, supabase])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!currentUserId || selectedMembers.length === 0) return
    setLoading(true)

    const numericAmount = parseFloat(amount)
    if (isNaN(numericAmount) || numericAmount <= 0) {
      toast.error('Please enter a valid amount')
      setLoading(false)
      return
    }

    // Create expense
    const { data: expense, error: expenseError } = await supabase
      .from('expenses')
      .insert({
        group_id: groupId,
        paid_by: currentUserId,
        title,
        amount: numericAmount,
        category,
        description,
        split_type: 'equal',
      })
      .select()
      .single()

    if (expenseError || !expense) {
      toast.error('Failed to create expense')
      setLoading(false)
      return
    }

    // Create splits (equal split)
    const splitAmount = numericAmount / selectedMembers.length
    const splits = selectedMembers.map(userId => ({
      expense_id: expense.id,
      user_id: userId,
      amount: splitAmount,
      is_settled: userId === currentUserId, // Payer's split is automatically settled
    }))

    const { error: splitsError } = await supabase
      .from('expense_splits')
      .insert(splits)

    if (splitsError) {
      toast.error('Failed to create expense splits')
      setLoading(false)
      return
    }

    toast.success('Expense added!')
    router.push(`/expenses/${groupId}`)
  }

  const toggleMember = (userId: string) => {
    setSelectedMembers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  const splitAmount = selectedMembers.length > 0 && amount
    ? (parseFloat(amount) / selectedMembers.length).toFixed(2)
    : '0.00'

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <LandingHeader />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-lg">
        <Button variant="ghost" asChild className="mb-6">
          <Link href={`/expenses/${groupId}`}>
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to group
          </Link>
        </Button>

        <Card>
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Receipt className="h-8 w-8 text-primary" />
              </div>
            </div>
            <CardTitle className="text-2xl">Add Expense</CardTitle>
            <CardDescription>
              Add an expense and split it with group members
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Description</Label>
                <Input
                  id="title"
                  placeholder="What was the expense for?"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (₹)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Notes (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Add any additional details..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={2}
                />
              </div>

              {/* Split With */}
              <div className="space-y-3">
                <Label>Split with</Label>
                <div className="space-y-2 p-3 rounded-lg border border-border">
                  {members.map((member) => (
                    <label
                      key={member.id}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <Checkbox
                        checked={selectedMembers.includes(member.user_id)}
                        onCheckedChange={() => toggleMember(member.user_id)}
                      />
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs bg-primary/10 text-primary">
                          {member.user?.full_name?.charAt(0) || 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm flex-1">
                        {member.user?.full_name || 'Unknown'}
                        {member.user_id === currentUserId && ' (You)'}
                      </span>
                    </label>
                  ))}
                </div>
                {selectedMembers.length > 0 && amount && (
                  <p className="text-sm text-muted-foreground">
                    Each person pays: <span className="font-medium text-foreground">₹{splitAmount}</span>
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={loading || !title.trim() || !amount || selectedMembers.length === 0}
              >
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Add Expense
              </Button>
            </CardContent>
          </form>
        </Card>
      </main>
    </div>
  )
}
