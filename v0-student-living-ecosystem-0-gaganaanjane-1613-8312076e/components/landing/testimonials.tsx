import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Sharma',
    college: 'IIT Delhi',
    avatar: 'PS',
    rating: 5,
    text: 'Found my perfect PG within a day! The roommate matching feature connected me with someone who has the same study schedule. Best decision ever.',
  },
  {
    name: 'Rahul Verma',
    college: 'BITS Pilani',
    avatar: 'RV',
    rating: 5,
    text: 'The expense splitting feature is a lifesaver. No more awkward conversations about who owes what. Everything is tracked automatically.',
  },
  {
    name: 'Ananya Patel',
    college: 'NIT Trichy',
    avatar: 'AP',
    rating: 5,
    text: 'Sold all my old textbooks on the marketplace and bought second-hand furniture for my new room. Saved so much money!',
  },
  {
    name: 'Vikram Singh',
    college: 'VIT Vellore',
    avatar: 'VS',
    rating: 5,
    text: 'The AI roommate matching is incredible. My roommate and I have similar sleep schedules, cleanliness standards, and even study habits!',
  },
]

export function LandingTestimonials() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Loved by Students Across India
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of students who have found their perfect living situation with NestMate.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="bg-card border-border/50">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  &quot;{testimonial.text}&quot;
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.college}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
