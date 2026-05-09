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
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { ChevronLeft, Loader2, Sun, Moon, Clock, Home, Book, BookOpen, Users } from 'lucide-react'
import { toast } from 'sonner'

export default function RoommatePreferencesPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)

  // Form state
  const [sleepSchedule, setSleepSchedule] = useState<string>('flexible')
  const [cleanlinessLevel, setCleanlinessLevel] = useState(3)
  const [noiseTolerance, setNoiseTolerance] = useState(3)
  const [guestPolicy, setGuestPolicy] = useState('sometimes')
  const [smoking, setSmoking] = useState(false)
  const [pets, setPets] = useState(false)
  const [studyHabits, setStudyHabits] = useState('both')
  const [budgetMin, setBudgetMin] = useState(5000)
  const [budgetMax, setBudgetMax] = useState(15000)
  const [preferredLocation, setPreferredLocation] = useState('')
  const [bio, setBio] = useState('')

  async function handleSubmit() {
    setLoading(true)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      toast.error('Please log in to save your preferences')
      router.push('/auth/login')
      return
    }

    // Update profile bio
    await supabase
      .from('profiles')
      .update({ bio })
      .eq('id', user.id)

    // Upsert roommate preferences
    const { error } = await supabase
      .from('roommate_preferences')
      .upsert({
        user_id: user.id,
        sleep_schedule: sleepSchedule,
        cleanliness_level: cleanlinessLevel,
        noise_tolerance: noiseTolerance,
        guest_policy: guestPolicy,
        smoking,
        pets,
        study_habits: studyHabits,
        budget_min: budgetMin,
        budget_max: budgetMax,
        preferred_location: preferredLocation,
        looking_for_roommate: true,
        updated_at: new Date().toISOString(),
      })

    if (error) {
      toast.error('Failed to save preferences')
      setLoading(false)
      return
    }

    toast.success('Preferences saved! Finding your matches...')
    router.push('/roommates')
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <LandingHeader />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-2xl">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/roommates">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to roommates
          </Link>
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Create Your Profile</h1>
          <p className="text-muted-foreground">
            Tell us about yourself so we can find compatible roommates for you
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex-1 h-2 rounded-full ${s <= step ? 'bg-primary' : 'bg-muted'}`}
            />
          ))}
        </div>

        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Lifestyle Preferences</CardTitle>
              <CardDescription>Help us understand your daily habits</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Sleep Schedule */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Sleep Schedule</Label>
                <RadioGroup value={sleepSchedule} onValueChange={setSleepSchedule}>
                  <div className="grid grid-cols-3 gap-3">
                    <label className={`flex flex-col items-center gap-2 p-4 rounded-lg border cursor-pointer transition-colors ${sleepSchedule === 'early_bird' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}>
                      <RadioGroupItem value="early_bird" id="early" className="sr-only" />
                      <Sun className="h-6 w-6 text-primary" />
                      <span className="text-sm font-medium">Early Bird</span>
                      <span className="text-xs text-muted-foreground">Sleep by 10 PM</span>
                    </label>
                    <label className={`flex flex-col items-center gap-2 p-4 rounded-lg border cursor-pointer transition-colors ${sleepSchedule === 'night_owl' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}>
                      <RadioGroupItem value="night_owl" id="night" className="sr-only" />
                      <Moon className="h-6 w-6 text-primary" />
                      <span className="text-sm font-medium">Night Owl</span>
                      <span className="text-xs text-muted-foreground">After midnight</span>
                    </label>
                    <label className={`flex flex-col items-center gap-2 p-4 rounded-lg border cursor-pointer transition-colors ${sleepSchedule === 'flexible' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}>
                      <RadioGroupItem value="flexible" id="flex" className="sr-only" />
                      <Clock className="h-6 w-6 text-primary" />
                      <span className="text-sm font-medium">Flexible</span>
                      <span className="text-xs text-muted-foreground">Varies</span>
                    </label>
                  </div>
                </RadioGroup>
              </div>

              {/* Cleanliness Level */}
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label className="text-sm font-medium">Cleanliness Level</Label>
                  <span className="text-sm text-muted-foreground">{cleanlinessLevel}/5</span>
                </div>
                <Slider
                  min={1}
                  max={5}
                  step={1}
                  value={[cleanlinessLevel]}
                  onValueChange={([v]) => setCleanlinessLevel(v)}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Relaxed</span>
                  <span>Very Clean</span>
                </div>
              </div>

              {/* Noise Tolerance */}
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label className="text-sm font-medium">Noise Tolerance</Label>
                  <span className="text-sm text-muted-foreground">{noiseTolerance}/5</span>
                </div>
                <Slider
                  min={1}
                  max={5}
                  step={1}
                  value={[noiseTolerance]}
                  onValueChange={([v]) => setNoiseTolerance(v)}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Need Quiet</span>
                  <span>Noise OK</span>
                </div>
              </div>

              <Button onClick={() => setStep(2)} className="w-full">
                Continue
              </Button>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Living Preferences</CardTitle>
              <CardDescription>Tell us about your living requirements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Guest Policy */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Guest Policy</Label>
                <RadioGroup value={guestPolicy} onValueChange={setGuestPolicy} className="grid grid-cols-2 gap-3">
                  {['never', 'rarely', 'sometimes', 'often'].map((policy) => (
                    <label
                      key={policy}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${guestPolicy === policy ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}
                    >
                      <RadioGroupItem value={policy} className="sr-only" />
                      <Users className="h-4 w-4 text-primary" />
                      <span className="text-sm capitalize">{policy}</span>
                    </label>
                  ))}
                </RadioGroup>
              </div>

              {/* Study Habits */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Where do you study?</Label>
                <RadioGroup value={studyHabits} onValueChange={setStudyHabits}>
                  <div className="grid grid-cols-3 gap-3">
                    <label className={`flex flex-col items-center gap-2 p-4 rounded-lg border cursor-pointer transition-colors ${studyHabits === 'at_home' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}>
                      <RadioGroupItem value="at_home" className="sr-only" />
                      <Home className="h-6 w-6 text-primary" />
                      <span className="text-sm">At Home</span>
                    </label>
                    <label className={`flex flex-col items-center gap-2 p-4 rounded-lg border cursor-pointer transition-colors ${studyHabits === 'library' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}>
                      <RadioGroupItem value="library" className="sr-only" />
                      <Book className="h-6 w-6 text-primary" />
                      <span className="text-sm">Library</span>
                    </label>
                    <label className={`flex flex-col items-center gap-2 p-4 rounded-lg border cursor-pointer transition-colors ${studyHabits === 'both' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}>
                      <RadioGroupItem value="both" className="sr-only" />
                      <BookOpen className="h-6 w-6 text-primary" />
                      <span className="text-sm">Both</span>
                    </label>
                  </div>
                </RadioGroup>
              </div>

              {/* Toggles */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Smoking</Label>
                    <p className="text-xs text-muted-foreground">Do you smoke?</p>
                  </div>
                  <Switch checked={smoking} onCheckedChange={setSmoking} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Pets</Label>
                    <p className="text-xs text-muted-foreground">Are you okay with pets?</p>
                  </div>
                  <Switch checked={pets} onCheckedChange={setPets} />
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  Back
                </Button>
                <Button onClick={() => setStep(3)} className="flex-1">
                  Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Budget & Location</CardTitle>
              <CardDescription>Final details to complete your profile</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Budget */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">
                  Monthly Budget: ₹{budgetMin.toLocaleString()} - ₹{budgetMax.toLocaleString()}
                </Label>
                <Slider
                  min={2000}
                  max={30000}
                  step={1000}
                  value={[budgetMin, budgetMax]}
                  onValueChange={([min, max]) => {
                    setBudgetMin(min)
                    setBudgetMax(max)
                  }}
                />
              </div>

              {/* Location */}
              <div className="space-y-2">
                <Label htmlFor="location">Preferred Location</Label>
                <Input
                  id="location"
                  placeholder="e.g., Koramangala, Bangalore"
                  value={preferredLocation}
                  onChange={(e) => setPreferredLocation(e.target.value)}
                />
              </div>

              {/* Bio */}
              <div className="space-y-2">
                <Label htmlFor="bio">About You</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell potential roommates a bit about yourself..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                  Back
                </Button>
                <Button onClick={handleSubmit} disabled={loading} className="flex-1">
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save & Find Matches
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
