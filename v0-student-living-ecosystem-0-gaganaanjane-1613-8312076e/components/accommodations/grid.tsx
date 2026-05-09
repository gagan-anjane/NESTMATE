'use client'

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  MapPin, 
  IndianRupee, 
  Home, 
  Heart,
  BadgeCheck,
  Eye
} from 'lucide-react'
import type { Accommodation, Profile } from '@/lib/types'

interface AccommodationWithOwner extends Accommodation {
  owner: Profile | null
}

interface AccommodationGridProps {
  accommodations: AccommodationWithOwner[]
}

export function AccommodationGrid({ accommodations }: AccommodationGridProps) {
  if (accommodations.length === 0) {
    return (
      <div className="text-center py-16">
        <Home className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium text-foreground mb-2">No accommodations found</h3>
        <p className="text-muted-foreground mb-4">
          Try adjusting your filters or search terms
        </p>
        <Button variant="outline" asChild>
          <Link href="/accommodations">Clear all filters</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
      {accommodations.map((accommodation) => (
        <AccommodationCard key={accommodation.id} accommodation={accommodation} />
      ))}
    </div>
  )
}

function AccommodationCard({ accommodation }: { accommodation: AccommodationWithOwner }) {
  const typeLabels: Record<string, string> = {
    room: 'Single Room',
    pg: 'PG',
    hostel: 'Hostel',
    apartment: 'Apartment',
    flat: 'Shared Flat',
  }

  const genderLabels: Record<string, string> = {
    male: 'Male Only',
    female: 'Female Only',
    any: 'Co-ed',
  }

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/accommodations/${accommodation.id}`}>
        <div className="relative h-48 bg-muted">
          {accommodation.images && accommodation.images.length > 0 ? (
            <img
              src={accommodation.images[0]}
              alt={accommodation.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Home className="h-12 w-12 text-muted-foreground" />
            </div>
          )}
          <Button
            variant="secondary"
            size="icon"
            className="absolute top-3 right-3 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.preventDefault()
              // TODO: Add to favorites
            }}
          >
            <Heart className="h-4 w-4" />
          </Button>
          <div className="absolute bottom-3 left-3 flex gap-2">
            <Badge variant="secondary" className="text-xs">
              {typeLabels[accommodation.type] || accommodation.type}
            </Badge>
            {accommodation.is_verified && (
              <Badge className="text-xs bg-primary/90">
                <BadgeCheck className="h-3 w-3 mr-1" />
                Verified
              </Badge>
            )}
          </div>
        </div>
      </Link>

      <CardContent className="p-4">
        <Link href={`/accommodations/${accommodation.id}`}>
          <h3 className="font-semibold text-foreground mb-1 line-clamp-1 group-hover:text-primary transition-colors">
            {accommodation.title}
          </h3>
        </Link>

        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="line-clamp-1">
            {accommodation.locality}{accommodation.city ? `, ${accommodation.city}` : ''}
          </span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center text-lg font-bold text-primary">
            <IndianRupee className="h-4 w-4" />
            {accommodation.price.toLocaleString()}
            <span className="text-sm font-normal text-muted-foreground">/month</span>
          </div>
          {accommodation.gender_preference && (
            <Badge variant="outline" className="text-xs">
              {genderLabels[accommodation.gender_preference]}
            </Badge>
          )}
        </div>

        {accommodation.amenities && accommodation.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {accommodation.amenities.slice(0, 3).map((amenity) => (
              <span
                key={amenity}
                className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground"
              >
                {amenity}
              </span>
            ))}
            {accommodation.amenities.length > 3 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                +{accommodation.amenities.length - 3} more
              </span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-2">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="text-xs bg-primary/10 text-primary">
                {accommodation.owner?.full_name?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">
              {accommodation.owner?.full_name || 'Anonymous'}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Eye className="h-3 w-3" />
            {accommodation.views_count}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
