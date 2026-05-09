import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { LandingHeader } from '@/components/landing/header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  MapPin,
  ChevronLeft,
  Heart,
  Share2,
  BadgeCheck,
  MessageCircle,
  Tag,
  ShoppingBag,
  GraduationCap,
  Calendar,
} from 'lucide-react'

export default async function MarketplaceItemPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: item, error } = await supabase
    .from('marketplace_items')
    .select(`
      *,
      seller:profiles!seller_id(id, full_name, avatar_url, is_verified, college, created_at)
    `)
    .eq('id', id)
    .single()

  if (error || !item) {
    notFound()
  }

  const conditionLabels: Record<string, string> = {
    new: 'Brand New',
    like_new: 'Like New',
    good: 'Good Condition',
    fair: 'Fair Condition',
    poor: 'Poor Condition',
  }

  const categoryLabels: Record<string, string> = {
    books: 'Books & Stationery',
    electronics: 'Electronics',
    furniture: 'Furniture',
    clothing: 'Clothing',
    appliances: 'Appliances',
    sports: 'Sports & Fitness',
    other: 'Other',
  }

  const discount = item.original_price 
    ? Math.round((1 - item.price / item.original_price) * 100) 
    : 0

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <LandingHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/marketplace">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to marketplace
          </Link>
        </Button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden bg-muted aspect-square">
              {item.images && item.images.length > 0 ? (
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ShoppingBag className="h-16 w-16 text-muted-foreground" />
                </div>
              )}
              {discount > 0 && (
                <Badge className="absolute top-4 left-4 bg-red-500 text-white">
                  {discount}% OFF
                </Badge>
              )}
              <div className="absolute top-4 right-4 flex gap-2">
                <Button variant="secondary" size="icon">
                  <Heart className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Thumbnail gallery */}
            {item.images && item.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {item.images.slice(0, 4).map((img: string, i: number) => (
                  <div
                    key={i}
                    className="aspect-square rounded-lg overflow-hidden bg-muted cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Item Details */}
          <div className="space-y-6">
            {/* Title & Price */}
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="secondary">
                  {categoryLabels[item.category] || item.category}
                </Badge>
                <Badge variant="outline">
                  {conditionLabels[item.condition] || item.condition}
                </Badge>
                {item.is_negotiable && (
                  <Badge variant="outline">
                    <Tag className="h-3 w-3 mr-1" />
                    Negotiable
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                {item.title}
              </h1>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-primary">
                  ₹{item.price.toLocaleString()}
                </span>
                {item.original_price && item.original_price > item.price && (
                  <span className="text-lg text-muted-foreground line-through">
                    ₹{item.original_price.toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                {item.description || 'No description provided.'}
              </p>
            </div>

            {item.location && (
              <>
                <Separator />
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>Located in {item.location}</span>
                </div>
              </>
            )}

            <Separator />

            {/* Seller Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Sold by</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <Avatar className="h-14 w-14">
                    <AvatarFallback className="bg-primary/10 text-primary text-lg">
                      {item.seller?.full_name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-foreground">
                        {item.seller?.full_name || 'Anonymous'}
                      </span>
                      {item.seller?.is_verified && (
                        <BadgeCheck className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    {item.seller?.college && (
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                        <GraduationCap className="h-3 w-3" />
                        <span>{item.seller.college}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>
                        Member since {new Date(item.seller?.created_at || '').toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-3">
              <Button className="flex-1" size="lg">
                <MessageCircle className="h-4 w-4 mr-2" />
                Contact Seller
              </Button>
              <Button variant="outline" size="lg">
                Make Offer
              </Button>
            </div>

            {/* Safety Tips */}
            <Card className="bg-accent/20 border-accent/30">
              <CardContent className="pt-6">
                <h3 className="font-semibold text-foreground mb-2">Safety Tips</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Meet in a public place for exchanges</li>
                  <li>Verify the item before paying</li>
                  <li>Avoid advance payments to strangers</li>
                  <li>Report suspicious listings</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
