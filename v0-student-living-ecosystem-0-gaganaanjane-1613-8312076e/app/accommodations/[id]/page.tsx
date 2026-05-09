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
  IndianRupee,
  Home,
  Heart,
  Share2,
  BadgeCheck,
  Calendar,
  MessageCircle,
  ChevronLeft,
  Wifi,
  Wind,
  Car,
  Utensils,
  Dumbbell,
  Zap,
  Bath,
  Shirt,
} from 'lucide-react'

const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="h-4 w-4" />,
  AC: <Wind className="h-4 w-4" />,
  Parking: <Car className="h-4 w-4" />,
  Meals: <Utensils className="h-4 w-4" />,
  Gym: <Dumbbell className="h-4 w-4" />,
  'Power Backup': <Zap className="h-4 w-4" />,
  'Attached Bathroom': <Bath className="h-4 w-4" />,
  Laundry: <Shirt className="h-4 w-4" />,
}

export default async function AccommodationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: accommodation, error } = await supabase
    .from('accommodations')
    .select(`
      *,
      owner:profiles!owner_id(id, full_name, avatar_url, is_verified, phone, college)
    `)
    .eq('id', id)
    .single()

  if (error || !accommodation) {
    notFound()
  }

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
    <div className="min-h-screen flex flex-col bg-background">
      <LandingHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Back button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/accommodations">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to listings
          </Link>
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Images */}
            <div className="relative rounded-xl overflow-hidden bg-muted aspect-video">
              {accommodation.images && accommodation.images.length > 0 ? (
                <img
                  src={accommodation.images[0]}
                  alt={accommodation.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Home className="h-16 w-16 text-muted-foreground" />
                </div>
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

            {/* Title & Badges */}
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="secondary">
                  {typeLabels[accommodation.type] || accommodation.type}
                </Badge>
                {accommodation.is_verified && (
                  <Badge className="bg-primary">
                    <BadgeCheck className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                )}
                {accommodation.gender_preference && (
                  <Badge variant="outline">
                    {genderLabels[accommodation.gender_preference]}
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {accommodation.title}
              </h1>
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>
                  {accommodation.address || accommodation.locality}
                  {accommodation.city ? `, ${accommodation.city}` : ''}
                </span>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                {accommodation.description || 'No description provided.'}
              </p>
            </div>

            <Separator />

            {/* Amenities */}
            {accommodation.amenities && accommodation.amenities.length > 0 && (
              <>
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-4">Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {accommodation.amenities.map((amenity: string) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
                      >
                        <div className="text-primary">
                          {amenityIcons[amenity] || <Home className="h-4 w-4" />}
                        </div>
                        <span className="text-sm text-foreground">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <Separator />
              </>
            )}

            {/* Location */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Location</h2>
              <div className="rounded-xl bg-muted h-64 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MapPin className="h-8 w-8 mx-auto mb-2" />
                  <p>Map view coming soon</p>
                  <p className="text-sm">{accommodation.locality}, {accommodation.city}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Price Card */}
            <Card>
              <CardHeader>
                <div className="flex items-baseline gap-1">
                  <IndianRupee className="h-6 w-6 text-primary" />
                  <span className="text-3xl font-bold text-primary">
                    {accommodation.price.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                {accommodation.deposit && (
                  <p className="text-sm text-muted-foreground">
                    Deposit: ₹{accommodation.deposit.toLocaleString()}
                  </p>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                {accommodation.available_from && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>
                      Available from {new Date(accommodation.available_from).toLocaleDateString()}
                    </span>
                  </div>
                )}
                <Button className="w-full" size="lg">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contact Owner
                </Button>
                <Button variant="outline" className="w-full" size="lg">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Visit
                </Button>
              </CardContent>
            </Card>

            {/* Owner Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Listed by</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {accommodation.owner?.full_name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">
                        {accommodation.owner?.full_name || 'Anonymous'}
                      </span>
                      {accommodation.owner?.is_verified && (
                        <BadgeCheck className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    {accommodation.owner?.college && (
                      <p className="text-sm text-muted-foreground">
                        {accommodation.owner.college}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Safety Tips */}
            <Card className="bg-accent/20 border-accent/30">
              <CardContent className="pt-6">
                <h3 className="font-semibold text-foreground mb-2">Safety Tips</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Always verify the property in person</li>
                  <li>Never pay without visiting</li>
                  <li>Check all documents carefully</li>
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
