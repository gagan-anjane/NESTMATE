'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { SlidersHorizontal, X } from 'lucide-react'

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
  { value: 'new', label: 'Brand New' },
  { value: 'like_new', label: 'Like New' },
  { value: 'good', label: 'Good' },
  { value: 'fair', label: 'Fair' },
  { value: 'poor', label: 'Poor' },
]

export function MarketplaceFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (params: Record<string, string | null>) => {
      const newParams = new URLSearchParams(searchParams.toString())
      Object.entries(params).forEach(([key, value]) => {
        if (value === null) {
          newParams.delete(key)
        } else {
          newParams.set(key, value)
        }
      })
      return newParams.toString()
    },
    [searchParams]
  )

  const updateFilter = (key: string, value: string | null) => {
    router.push(`/marketplace?${createQueryString({ [key]: value })}`)
  }

  const clearFilters = () => {
    router.push('/marketplace')
  }

  const currentCategory = searchParams.get('category')
  const currentCondition = searchParams.get('condition')
  const currentMinPrice = parseInt(searchParams.get('minPrice') || '0')
  const currentMaxPrice = parseInt(searchParams.get('maxPrice') || '10000')
  const hasFilters = searchParams.toString().length > 0

  return (
    <Card className="sticky top-20">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5" />
          Filters
        </CardTitle>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Category */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Category</Label>
          <div className="space-y-2">
            {categories.map((cat) => (
              <label
                key={cat.value}
                className="flex items-center gap-2 cursor-pointer"
              >
                <Checkbox
                  checked={currentCategory === cat.value}
                  onCheckedChange={(checked) =>
                    updateFilter('category', checked ? cat.value : null)
                  }
                />
                <span className="text-sm text-muted-foreground">{cat.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">
            Price: ₹{currentMinPrice.toLocaleString()} - ₹{currentMaxPrice.toLocaleString()}
          </Label>
          <Slider
            min={0}
            max={10000}
            step={100}
            value={[currentMinPrice, currentMaxPrice]}
            onValueChange={([min, max]) => {
              router.push(
                `/marketplace?${createQueryString({
                  minPrice: min > 0 ? min.toString() : null,
                  maxPrice: max < 10000 ? max.toString() : null,
                })}`
              )
            }}
            className="pt-2"
          />
        </div>

        {/* Condition */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Condition</Label>
          <RadioGroup
            value={currentCondition || ''}
            onValueChange={(value) => updateFilter('condition', value || null)}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="" id="any-condition" />
              <Label htmlFor="any-condition" className="text-sm text-muted-foreground cursor-pointer">
                Any
              </Label>
            </div>
            {conditions.map((cond) => (
              <div key={cond.value} className="flex items-center space-x-2">
                <RadioGroupItem value={cond.value} id={cond.value} />
                <Label htmlFor={cond.value} className="text-sm text-muted-foreground cursor-pointer">
                  {cond.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  )
}
