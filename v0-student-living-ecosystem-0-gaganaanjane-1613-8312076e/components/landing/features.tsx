import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Home, 
  Users, 
  Wallet, 
  ShoppingBag, 
  Shield, 
  MessageCircle,
  MapPin,
  Calculator,
  Heart,
  Star,
  Clock,
  Smartphone
} from 'lucide-react'

const features = [
  {
    icon: Home,
    title: 'Smart Accommodation Search',
    description: 'Browse thousands of verified PGs, hostels, and apartments with advanced filters for location, price, amenities, and more.',
    highlights: ['Verified listings', 'Virtual tours', 'Instant booking'],
  },
  {
    icon: Users,
    title: 'AI Roommate Matching',
    description: 'Our intelligent algorithm matches you with compatible roommates based on lifestyle, habits, budget, and preferences.',
    highlights: ['Compatibility scoring', 'Lifestyle matching', 'Safe connections'],
  },
  {
    icon: Wallet,
    title: 'Expense Management',
    description: 'Split rent, utilities, and daily expenses effortlessly. Track who owes what and settle up with a single tap.',
    highlights: ['Auto-split bills', 'Payment reminders', 'Expense analytics'],
  },
  {
    icon: ShoppingBag,
    title: 'Student Marketplace',
    description: 'Buy and sell second-hand books, electronics, furniture, and more within your student community.',
    highlights: ['Verified sellers', 'Secure chat', 'Local deals'],
  },
]

const additionalFeatures = [
  { icon: Shield, title: 'Verified Profiles', description: 'Student ID verification for safety' },
  { icon: MessageCircle, title: 'Secure Messaging', description: 'Chat with listings and roommates' },
  { icon: MapPin, title: 'Location Insights', description: 'Nearby colleges and amenities' },
  { icon: Calculator, title: 'Budget Calculator', description: 'Plan your monthly expenses' },
  { icon: Heart, title: 'Save Favorites', description: 'Shortlist rooms and items' },
  { icon: Star, title: 'Reviews & Ratings', description: 'Real feedback from students' },
  { icon: Clock, title: 'Quick Move-in', description: 'Same-day accommodation options' },
  { icon: Smartphone, title: 'Mobile Friendly', description: 'Access anywhere, anytime' },
]

export function LandingFeatures() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Everything You Need for Student Life
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            From finding your perfect place to managing daily expenses, 
            we&apos;ve got every aspect of student living covered.
          </p>
        </div>

        {/* Main features */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {features.map((feature) => (
            <Card key={feature.title} className="border-border/50 hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {feature.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional features grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {additionalFeatures.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-colors"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-3">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="font-medium text-foreground text-sm mb-1">{feature.title}</h3>
              <p className="text-xs text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
