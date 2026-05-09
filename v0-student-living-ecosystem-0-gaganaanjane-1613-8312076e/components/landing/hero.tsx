import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Search, Users, Wallet, ShoppingBag } from 'lucide-react'

export function LandingHero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5">
            Trusted by 10,000+ students across India
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6 text-balance">
            Your Complete Platform for{' '}
            <span className="text-primary">Student Living</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
            Find your perfect accommodation, match with compatible roommates, 
            split expenses effortlessly, and trade in the student marketplace. 
            All in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" asChild className="text-base px-8">
              <Link href="/auth/sign-up">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-base px-8">
              <Link href="/accommodations">
                Browse Listings
              </Link>
            </Button>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            <FeatureHighlight
              icon={<Search className="h-5 w-5" />}
              title="Find Rooms"
              description="PGs, Hostels & Flats"
            />
            <FeatureHighlight
              icon={<Users className="h-5 w-5" />}
              title="Match Roommates"
              description="AI-powered matching"
            />
            <FeatureHighlight
              icon={<Wallet className="h-5 w-5" />}
              title="Split Bills"
              description="Track & settle easily"
            />
            <FeatureHighlight
              icon={<ShoppingBag className="h-5 w-5" />}
              title="Marketplace"
              description="Buy & sell items"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function FeatureHighlight({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-colors">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
