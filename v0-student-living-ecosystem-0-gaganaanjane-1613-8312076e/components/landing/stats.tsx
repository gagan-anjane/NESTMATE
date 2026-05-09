export function LandingStats() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatItem value="10,000+" label="Active Students" />
          <StatItem value="5,000+" label="Verified Listings" />
          <StatItem value="2,500+" label="Roommate Matches" />
          <StatItem value="50+" label="Cities Covered" />
        </div>
      </div>
    </section>
  )
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{value}</div>
      <div className="text-sm md:text-base text-muted-foreground">{label}</div>
    </div>
  )
}
