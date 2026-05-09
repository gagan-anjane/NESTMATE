'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { DashboardHeader } from '@/components/dashboard/header'
import { DashboardSidebar } from '@/components/dashboard/sidebar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { ChevronLeft, Loader2, Home } from 'lucide-react'
import { toast } from 'sonner'

const accommodationTypes = [
  { value: 'room', label: 'Single Room' },
  { value: 'pg', label: 'Paying Guest (PG)' },
  { value: 'hostel', label: 'Hostel' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'flat', label: 'Shared Flat' },
]

const amenitiesList = [
  'WiFi',
  'AC',
  'Attached Bathroom',
  'Laundry',
  'Meals',
  'Parking',
  'Gym',
  'Power Backup',
  'TV',
  'Refrigerator',
  'Study Table',
  'Wardrobe',
]

export default function NewListingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  // Form state
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState('')
  const [price, setPrice] = useState('')
  const [deposit, setDeposit] = useState('')
  const [address, setAddress] = useState('')
  const [locality, setLocality] = useState('')
  const [city, setCity] = useState('')
  const [genderPreference, setGenderPreference] = useState('any')
  const [amenities, setAmenities] = useState<string[]>([])

  const toggleAmenity = (amenity: string) => {
    setAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      toast.error('Please log in to create a listing')
      router.push('/auth/login')
      return
    }

    const { data: listing, error } = await supabase
      .from('accommodations')
      .insert({
        owner_id: user.id,
        title,
        description,
        type,
        price: parseInt(price),
        deposit: deposit ? parseInt(deposit) : null,
        address,
        locality,
        city,
        gender_preference: genderPreference,
        amenities,
        images: [],
        is_active: true,
      })
      .select()
      .single()

    if (error || !listing) {
      toast.error('Failed to create listing')
      setLoading(false)
      return
    }

    toast.success('Listing created successfully!')
    router.push(`/accommodations/${listing.id}`)
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={null} />
      <div className="flex">
        <DashboardSidebar />
        <main className="flex-1 p-6 lg:p-8 max-w-3xl">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/dashboard/listings">
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back to listings
            </Link>
          </Button>

          <Card>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Home className="h-8 w-8 text-primary" />
                </div>
              </div>
              <CardTitle className="text-2xl">Create New Listing</CardTitle>
              <CardDescription>
                List your room, PG, or accommodation for students to discover
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-6">
                {/* Basic Info */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Listing Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Spacious AC room near IIT Delhi"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your accommodation in detail..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={4}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <Select value={type} onValueChange={setType} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          {accommodationTypes.map((t) => (
                            <SelectItem key={t.value} value={t.value}>
                              {t.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Gender Preference</Label>
                      <Select value={genderPreference} onValueChange={setGenderPreference}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">Any (Co-ed)</SelectItem>
                          <SelectItem value="male">Male Only</SelectItem>
                          <SelectItem value="female">Female Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Pricing */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Monthly Rent (₹)</Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="e.g., 8000"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      min="0"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deposit">Security Deposit (₹)</Label>
                    <Input
                      id="deposit"
                      type="number"
                      placeholder="e.g., 16000"
                      value={deposit}
                      onChange={(e) => setDeposit(e.target.value)}
                      min="0"
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="address">Full Address</Label>
                    <Input
                      id="address"
                      placeholder="House/Building number, Street name"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="locality">Locality/Area</Label>
                      <Input
                        id="locality"
                        placeholder="e.g., Hauz Khas"
                        value={locality}
                        onChange={(e) => setLocality(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        placeholder="e.g., New Delhi"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Amenities */}
                <div className="space-y-3">
                  <Label>Amenities</Label>
                  <div className="grid grid-cols-3 gap-3 p-4 rounded-lg border border-border">
                    {amenitiesList.map((amenity) => (
                      <label
                        key={amenity}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <Checkbox
                          checked={amenities.includes(amenity)}
                          onCheckedChange={() => toggleAmenity(amenity)}
                        />
                        <span className="text-sm">{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={loading || !title.trim() || !price || !type || !locality || !city}
                >
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Create Listing
                </Button>
              </CardContent>
            </form>
          </Card>
        </main>
      </div>
    </div>
  )
}
