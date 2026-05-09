'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Input } from '@/components/ui/input'
import { SlidersHorizontal, X } from 'lucide-react'

export function RoommateFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (params: Record<string, string | null>) => {
      const newParams = new URLSearchParams(searchParams.toString())
      Object.entries(params).forEach(([key, value]) => {
        if (value === null || value === '') {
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
    router.push(`/roommates?${createQueryString({ [key]: value })}`)
  }

  const clearFilters = () => {
    router.push('/roommates')
  }

  const currentSleep = searchParams.get('sleep') || ''
  const currentCleanliness = parseInt(searchParams.get('cleanliness') || '1')
  const currentBudgetMin = parseInt(searchParams.get('budget_min') || '0')
  const currentBudgetMax = parseInt(searchParams.get('budget_max') || '30000')
  const currentLocation = searchParams.get('location') || ''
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
        {/* Location */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Preferred Location</Label>
          <Input
            placeholder="e.g., Koramangala, Mumbai"
            value={currentLocation}
            onChange={(e) => updateFilter('location', e.target.value || null)}
          />
        </div>

        {/* Budget Range */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">
            Budget: ₹{currentBudgetMin.toLocaleString()} - ₹{currentBudgetMax.toLocaleString()}
          </Label>
          <Slider
            min={0}
            max={30000}
            step={1000}
            value={[currentBudgetMin, currentBudgetMax]}
            onValueChange={([min, max]) => {
              router.push(
                `/roommates?${createQueryString({
                  budget_min: min.toString(),
                  budget_max: max.toString(),
                })}`
              )
            }}
            className="pt-2"
          />
        </div>

        {/* Sleep Schedule */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Sleep Schedule</Label>
          <RadioGroup
            value={currentSleep}
            onValueChange={(value) => updateFilter('sleep', value || null)}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="" id="any-sleep" />
              <Label htmlFor="any-sleep" className="text-sm text-muted-foreground cursor-pointer">
                Any
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="early_bird" id="early" />
              <Label htmlFor="early" className="text-sm text-muted-foreground cursor-pointer">
                Early Bird (Before 10 PM)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="night_owl" id="night" />
              <Label htmlFor="night" className="text-sm text-muted-foreground cursor-pointer">
                Night Owl (After midnight)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="flexible" id="flexible" />
              <Label htmlFor="flexible" className="text-sm text-muted-foreground cursor-pointer">
                Flexible
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Cleanliness Level */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">
            Min Cleanliness Level: {currentCleanliness}/5
          </Label>
          <Slider
            min={1}
            max={5}
            step={1}
            value={[currentCleanliness]}
            onValueChange={([value]) => {
              updateFilter('cleanliness', value > 1 ? value.toString() : null)
            }}
            className="pt-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Relaxed</span>
            <span>Very Clean</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
