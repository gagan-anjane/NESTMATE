'use client'

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  ShoppingBag, 
  Heart,
  MapPin,
  BadgeCheck,
  Tag
} from 'lucide-react'
import type { MarketplaceItem, Profile } from '@/lib/types'

interface ItemWithSeller extends MarketplaceItem {
  seller: Profile | null
}

interface MarketplaceGridProps {
  items: ItemWithSeller[]
}

export function MarketplaceGrid({ items }: MarketplaceGridProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium text-foreground mb-2">No items found</h3>
        <p className="text-muted-foreground mb-4">
          Try adjusting your filters or search terms
        </p>
        <Button variant="outline" asChild>
          <Link href="/marketplace">Clear all filters</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
      {items.map((item) => (
        <MarketplaceCard key={item.id} item={item} />
      ))}
    </div>
  )
}

function MarketplaceCard({ item }: { item: ItemWithSeller }) {
  const conditionLabels: Record<string, string> = {
    new: 'New',
    like_new: 'Like New',
    good: 'Good',
    fair: 'Fair',
    poor: 'Poor',
  }

  const categoryLabels: Record<string, string> = {
    books: 'Books',
    electronics: 'Electronics',
    furniture: 'Furniture',
    clothing: 'Clothing',
    appliances: 'Appliances',
    sports: 'Sports',
    other: 'Other',
  }

  const discount = item.original_price 
    ? Math.round((1 - item.price / item.original_price) * 100) 
    : 0

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/marketplace/${item.id}`}>
        <div className="relative aspect-square bg-muted">
          {item.images && item.images.length > 0 ? (
            <img
              src={item.images[0]}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
          )}
          <Button
            variant="secondary"
            size="icon"
            className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.preventDefault()
              // TODO: Add to favorites
            }}
          >
            <Heart className="h-3.5 w-3.5" />
          </Button>
          {discount > 0 && (
            <Badge className="absolute top-2 left-2 bg-red-500 text-white text-xs">
              {discount}% OFF
            </Badge>
          )}
        </div>
      </Link>

      <CardContent className="p-3">
        <Link href={`/marketplace/${item.id}`}>
          <h3 className="font-medium text-sm text-foreground line-clamp-2 group-hover:text-primary transition-colors mb-1">
            {item.title}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-lg font-bold text-primary">
            ₹{item.price.toLocaleString()}
          </span>
          {item.original_price && item.original_price > item.price && (
            <span className="text-xs text-muted-foreground line-through">
              ₹{item.original_price.toLocaleString()}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-1 mb-2">
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
            {conditionLabels[item.condition] || item.condition}
          </Badge>
          {item.is_negotiable && (
            <Badge variant="outline" className="text-[10px] px-1.5 py-0">
              <Tag className="h-2.5 w-2.5 mr-0.5" />
              Negotiable
            </Badge>
          )}
        </div>

        {item.location && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span className="truncate">{item.location}</span>
          </div>
        )}

        {item.seller?.is_verified && (
          <div className="flex items-center gap-1 text-xs text-primary mt-1">
            <BadgeCheck className="h-3 w-3" />
            <span>Verified Seller</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
