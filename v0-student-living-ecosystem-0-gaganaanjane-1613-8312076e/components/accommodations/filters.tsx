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

const accommodationTypes = [
  { value: 'room', label: 'Single Room' },
  { value: 'pg', label: 'PG' },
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
]

export function AccommodationFilters() {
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
    router.push(`/accommodations?${createQueryString({ [key]: value })}`)
  }

  const clearFilters = () => {
    router.push('/accommodations')
  }

  const currentType = searchParams.get('type')
  const currentGender = searchParams.get('gender') || 'any'
  const currentMinPrice = parseInt(searchParams.get('minPrice') || '0')
  const currentMaxPrice = parseInt(searchParams.get('maxPrice') || '50000')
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
        {/* Accommodation Type */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Type</Label>
          <div className="space-y-2">
            {accommodationTypes.map((type) => (
              <label
                key={type.value}
                className="flex items-center gap-2 cursor-pointer"
              >
                <Checkbox
                  checked={currentType === type.value}
                  onCheckedChange={(checked) =>
                    updateFilter('type', checked ? type.value : null)
                  }
                />
                <span className="text-sm text-muted-foreground">{type.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">
            Price Range: ₹{currentMinPrice.toLocaleString()} - ₹{currentMaxPrice.toLocaleString()}
          </Label>
          <Slider
            min={0}
            max={50000}
            step={1000}
            value={[currentMinPrice, currentMaxPrice]}
            onValueChange={([min, max]) => {
              router.push(
                `/accommodations?${createQueryString({
                  minPrice: min.toString(),
                  maxPrice: max.toString(),
                })}`
              )
            }}
            className="pt-2"
          />
        </div>

        {/* Gender Preference */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Gender Preference</Label>
          <RadioGroup
            value={currentGender}
            onValueChange={(value) => updateFilter('gender', value === 'any' ? null : value)}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="any" id="any" />
              <Label htmlFor="any" className="text-sm text-muted-foreground cursor-pointer">
                Any
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="male" id="male" />
              <Label htmlFor="male" className="text-sm text-muted-foreground cursor-pointer">
                Male Only
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="female" id="female" />
              <Label htmlFor="female" className="text-sm text-muted-foreground cursor-pointer">
                Female Only
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Amenities */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Amenities</Label>
          <div className="grid grid-cols-2 gap-2">
            {amenitiesList.map((amenity) => (
              <label
                key={amenity}
                className="flex items-center gap-2 cursor-pointer"
              >
                <Checkbox />
                <span className="text-xs text-muted-foreground">{amenity}</span>
              </label>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
