'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { LandingHeader } from '@/components/landing/header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ChevronLeft, Loader2, Users } from 'lucide-react'
import { toast } from 'sonner'

export default function NewExpenseGroupPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      toast.error('Please log in to create a group')
      router.push('/auth/login')
      return
    }

    // Create the group
    const { data: group, error: groupError } = await supabase
      .from('expense_groups')
      .insert({
        name,
        description,
        created_by: user.id,
      })
      .select()
      .single()

    if (groupError || !group) {
      toast.error('Failed to create group')
      setLoading(false)
      return
    }

    // Add creator as a member
    const { error: memberError } = await supabase
      .from('expense_group_members')
      .insert({
        group_id: group.id,
        user_id: user.id,
      })

    if (memberError) {
      toast.error('Failed to add you to the group')
      setLoading(false)
      return
    }

    toast.success('Group created! Add members to start splitting expenses.')
    router.push(`/expenses/${group.id}`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <LandingHeader />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-lg">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/expenses">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to expenses
          </Link>
        </Button>

        <Card>
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Users className="h-8 w-8 text-primary" />
              </div>
            </div>
            <CardTitle className="text-2xl">Create Expense Group</CardTitle>
            <CardDescription>
              Start a group to split expenses with roommates or friends
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Group Name</Label>
                <Input
                  id="name"
                  placeholder="e.g., Apartment 302, Road Trip Fund"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="What is this group for?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading || !name.trim()}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Group
              </Button>
            </CardContent>
          </form>
        </Card>
      </main>
    </div>
  )
}
