'use client'

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import {
  Users,
  MapPin,
  IndianRupee,
  Moon,
  Sun,
  Clock,
  Sparkles,
  BadgeCheck,
  MessageCircle,
  GraduationCap,
} from 'lucide-react'
import type { RoommatePreferences, Profile } from '@/lib/types'

interface PreferencesWithUser extends RoommatePreferences {
  user: Profile | null
}

interface RoommateGridProps {
  preferences: PreferencesWithUser[]
}

// Simple compatibility score calculation (would be more sophisticated with AI)
function calculateCompatibility(prefs: RoommatePreferences): number {
  // This is a placeholder - in a real app, this would compare against the current user's preferences
  const baseScore = 70
  const randomBonus = Math.floor(Math.random() * 25)
  return Math.min(baseScore + randomBonus, 98)
}

export function RoommateGrid({ preferences }: RoommateGridProps) {
  if (preferences.length === 0) {
    return (
      <div className="text-center py-16">
        <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium text-foreground mb-2">No roommates found</h3>
        <p className="text-muted-foreground mb-4">
          Try adjusting your filters or check back later
        </p>
        <Button variant="outline" asChild>
          <Link href="/roommates">Clear all filters</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {preferences.map((pref) => (
        <RoommateCard key={pref.id} preferences={pref} />
      ))}
    </div>
  )
}

function RoommateCard({ preferences }: { preferences: PreferencesWithUser }) {
  const compatibilityScore = calculateCompatibility(preferences)
  const user = preferences.user

  const sleepLabels: Record<string, { label: string; icon: React.ReactNode }> = {
    early_bird: { label: 'Early Bird', icon: <Sun className="h-3 w-3" /> },
    night_owl: { label: 'Night Owl', icon: <Moon className="h-3 w-3" /> },
    flexible: { label: 'Flexible', icon: <Clock className="h-3 w-3" /> },
  }

  const sleepInfo = preferences.sleep_schedule
    ? sleepLabels[preferences.sleep_schedule]
    : null

  return (
    <Card className="group hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="text-lg bg-primary/10 text-primary">
              {user?.full_name?.charAt(0) || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-foreground truncate">
                {user?.full_name || 'Anonymous'}
              </h3>
              {user?.is_verified && (
                <BadgeCheck className="h-4 w-4 text-primary shrink-0" />
              )}
            </div>
            {user?.college && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                <GraduationCap className="h-3 w-3" />
                <span className="truncate">{user.college}</span>
              </div>
            )}
            {preferences.preferred_location && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span className="truncate">{preferences.preferred_location}</span>
              </div>
            )}
          </div>
          {/* Compatibility Score */}
          <div className="text-center shrink-0">
            <div className="relative h-14 w-14">
              <svg className="h-14 w-14 -rotate-90">
                <circle
                  cx="28"
                  cy="28"
                  r="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="text-muted"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeDasharray={`${(compatibilityScore / 100) * 150.8} 150.8`}
                  className="text-primary"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">{compatibilityScore}%</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Match</p>
          </div>
        </div>

        {/* Bio */}
        {user?.bio && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {user.bio}
          </p>
        )}

        {/* Preferences Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {sleepInfo && (
            <Badge variant="secondary" className="text-xs">
              {sleepInfo.icon}
              <span className="ml-1">{sleepInfo.label}</span>
            </Badge>
          )}
          {preferences.cleanliness_level && (
            <Badge variant="secondary" className="text-xs">
              Cleanliness: {preferences.cleanliness_level}/5
            </Badge>
          )}
          {preferences.smoking !== null && (
            <Badge variant={preferences.smoking ? 'destructive' : 'secondary'} className="text-xs">
              {preferences.smoking ? 'Smoker' : 'Non-smoker'}
            </Badge>
          )}
          {preferences.pets !== null && (
            <Badge variant="secondary" className="text-xs">
              {preferences.pets ? 'Pet friendly' : 'No pets'}
            </Badge>
          )}
        </div>

        {/* Budget */}
        {(preferences.budget_min || preferences.budget_max) && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <IndianRupee className="h-4 w-4" />
            <span>
              Budget: ₹{preferences.budget_min?.toLocaleString() || '0'} - ₹
              {preferences.budget_max?.toLocaleString() || '30,000'}/month
            </span>
          </div>
        )}

        {/* Matching Factors */}
        <div className="p-3 rounded-lg bg-primary/5 border border-primary/10 mb-4">
          <div className="flex items-center gap-2 text-sm text-primary mb-2">
            <Sparkles className="h-4 w-4" />
            <span className="font-medium">Why you match</span>
          </div>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>Similar sleep schedule preference</li>
            <li>Compatible cleanliness standards</li>
            <li>Overlapping budget range</li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button className="flex-1" asChild>
            <Link href={`/roommates/${preferences.user_id}`}>
              View Profile
            </Link>
          </Button>
          <Button variant="outline" size="icon">
            <MessageCircle className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
