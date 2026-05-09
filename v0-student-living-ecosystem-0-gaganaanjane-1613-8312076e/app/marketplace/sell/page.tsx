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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { ChevronLeft, Loader2, Package } from 'lucide-react'
import { toast } from 'sonner'

const categories = [
  { value: 'books', label: 'Books & Stationery' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'furniture', label: 'Furniture' },
  { value: 'clothing', label: 'Clothing' },
  { value: 'appliances', label: 'Appliances' },
  { value: 'sports', label: 'Sports & Fitness' },
  { value: 'other', label: 'Other' },
]

const conditions = [
  { value: 'new', label: 'Brand New - Never used, with tags/packaging' },
  { value: 'like_new', label: 'Like New - Barely used, excellent condition' },
  { value: 'good', label: 'Good - Used but well maintained' },
  { value: 'fair', label: 'Fair - Shows some wear, fully functional' },
  { value: 'poor', label: 'Poor - Heavy wear, may need repairs' },
]

export default function SellItemPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  // Form state
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [originalPrice, setOriginalPrice] = useState('')
  const [category, setCategory] = useState('')
  const [condition, setCondition] = useState('')
  const [location, setLocation] = useState('')
  const [isNegotiable, setIsNegotiable] = useState(true)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      toast.error('Please log in to list an item')
      router.push('/auth/login')
      return
    }

    const { data: item, error } = await supabase
      .from('marketplace_items')
      .insert({
        seller_id: user.id,
        title,
        description,
        price: parseFloat(price),
        original_price: originalPrice ? parseFloat(originalPrice) : null,
        category,
        condition,
        location,
        is_negotiable: isNegotiable,
        images: [],
        is_active: true,
        is_sold: false,
      })
      .select()
      .single()

    if (error || !item) {
      toast.error('Failed to list item')
      setLoading(false)
      return
    }

    toast.success('Item listed successfully!')
    router.push(`/marketplace/${item.id}`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <LandingHeader />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-2xl">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/marketplace">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to marketplace
          </Link>
        </Button>

        <Card>
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Package className="h-8 w-8 text-primary" />
              </div>
            </div>
            <CardTitle className="text-2xl">List an Item for Sale</CardTitle>
            <CardDescription>
              Sell your second-hand items to students in your community
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Engineering Mathematics Textbook"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your item in detail - include brand, model, any defects, etc."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                />
              </div>

              {/* Category & Condition */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={category} onValueChange={setCategory} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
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
                <div className="space-y-2">
                  <Label>Condition</Label>
                  <Select value={condition} onValueChange={setCondition} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      {conditions.map((cond) => (
                        <SelectItem key={cond.value} value={cond.value}>
                          {cond.label.split(' - ')[0]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Pricing */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Selling Price (₹)</Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="0"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    min="0"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="originalPrice">Original Price (₹) - Optional</Label>
                  <Input
                    id="originalPrice"
                    type="number"
                    placeholder="0"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    min="0"
                  />
                </div>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="e.g., Koramangala, Bangalore"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              {/* Negotiable */}
              <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div>
                  <Label className="text-sm font-medium">Price Negotiable?</Label>
                  <p className="text-xs text-muted-foreground">
                    Allow buyers to make offers
                  </p>
                </div>
                <Switch
                  checked={isNegotiable}
                  onCheckedChange={setIsNegotiable}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={loading || !title.trim() || !price || !category || !condition}
              >
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                List Item
              </Button>
            </CardContent>
          </form>
        </Card>
      </main>
    </div>
  )
}
