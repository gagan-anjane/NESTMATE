'use client'

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Users, ChevronRight, Plus } from 'lucide-react'
import type { ExpenseGroup, Profile, ExpenseGroupMember } from '@/lib/types'

interface GroupWithMembers extends ExpenseGroup {
  creator: Profile | null
  members: Array<{
    user: Profile | null
  }>
}

interface ExpenseGroupCardProps {
  group: GroupWithMembers
}

export function ExpenseGroupCard({ group }: ExpenseGroupCardProps) {
  const memberCount = group.members?.length || 0
  const displayMembers = group.members?.slice(0, 4) || []

  return (
    <Card className="group hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          {/* Group Icon */}
          <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Users className="h-7 w-7 text-primary" />
          </div>

          {/* Group Info */}
          <div className="flex-1 min-w-0">
            <Link href={`/expenses/${group.id}`}>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                {group.name}
              </h3>
            </Link>
            {group.description && (
              <p className="text-sm text-muted-foreground truncate">{group.description}</p>
            )}
            <div className="flex items-center gap-2 mt-2">
              {/* Member Avatars */}
              <div className="flex -space-x-2">
                {displayMembers.map((member, i) => (
                  <Avatar key={i} className="h-6 w-6 border-2 border-background">
                    <AvatarFallback className="text-xs bg-secondary text-secondary-foreground">
                      {member.user?.full_name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                ))}
                {memberCount > 4 && (
                  <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center border-2 border-background">
                    <span className="text-xs text-muted-foreground">+{memberCount - 4}</span>
                  </div>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {memberCount} member{memberCount !== 1 ? 's' : ''}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/expenses/${group.id}/add`}>
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href={`/expenses/${group.id}`}>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
