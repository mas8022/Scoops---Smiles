import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Sofia M.',
    avatar: '🧁',
    review:
      'The bubble waffle is absolutely incredible! I come here every weekend — best ice cream in the whole city, no contest.',
    rating: 5,
    bg: 'oklch(0.95 0.04 10)',
  },
  {
    name: 'James K.',
    avatar: '🍓',
    review:
      'Strawberry Dream flavor is perfection. The staff is so friendly and the place is super cute. My kids go crazy for it!',
    rating: 5,
    bg: 'oklch(0.95 0.04 165)',
  },
  {
    name: 'Aisha R.',
    avatar: '🌈',
    review:
      'I tried the sampler box and fell in love with Mint Chocolate and Mango Tango. This place deserves all the stars!',
    rating: 5,
    bg: 'oklch(0.96 0.06 90)',
  },
  {
    name: 'Daniel T.',
    avatar: '🍨',
    review:
      'The milkshakes are impossibly thick and delicious. Came for my birthday and they made it extra special. Love this place!',
    rating: 5,
    bg: 'oklch(0.95 0.04 265)',
  },
]

export default function TestimonialsSection() {
  return (
    <section
      id="gallery"
      className="py-24"
      style={{ background: 'oklch(0.97 0.02 165)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-4"
            style={{ background: 'oklch(0.55 0.18 165)', color: 'white' }}
          >
            Happy Customers
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-primary mb-4 text-balance">
            Sweet Words from Our Fans
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Don&apos;t just take our word for it — hear from the people who love us most.
          </p>
        </div>

        {/* Review cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="p-6 rounded-3xl flex flex-col gap-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              style={{ background: r.bg }}
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} size={14} fill="oklch(0.75 0.18 75)" color="oklch(0.75 0.18 75)" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-foreground/80 leading-relaxed flex-1">&ldquo;{r.review}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <span className="text-2xl">{r.avatar}</span>
                <span className="text-sm font-bold text-foreground">{r.name}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Summary rating */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={24} fill="oklch(0.75 0.18 75)" color="oklch(0.75 0.18 75)" />
            ))}
          </div>
          <p className="text-foreground font-bold text-lg">4.9 / 5 from 2,300+ reviews on Google &amp; Yelp</p>
        </div>
      </div>
    </section>
  )
}
