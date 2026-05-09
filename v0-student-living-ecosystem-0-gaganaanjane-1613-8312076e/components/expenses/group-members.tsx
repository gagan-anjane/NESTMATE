'use client'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { UserPlus } from 'lucide-react'
import type { Profile } from '@/lib/types'

interface GroupMember {
  id: string
  user_id: string
  user: Profile | null
}

interface GroupMembersProps {
  members: GroupMember[]
  groupId: string
  isCreator: boolean
}

export function GroupMembers({ members, groupId, isCreator }: GroupMembersProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">Members ({members.length})</CardTitle>
        {isCreator && (
          <Button variant="ghost" size="sm">
            <UserPlus className="h-4 w-4 mr-1" />
            Invite
          </Button>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {members.map((member) => (
            <div key={member.id} className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-primary/10 text-primary text-sm">
                  {member.user?.full_name?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {member.user?.full_name || 'Unknown'}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {member.user?.email}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
