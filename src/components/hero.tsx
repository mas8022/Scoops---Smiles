import Image from 'next/image'
import { Star } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
      style={{ background: 'oklch(0.99 0.01 80)' }}
    >
      {/* Decorative blobs */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-30"
        style={{ background: 'oklch(0.72 0.19 10)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-32 w-80 h-80 rounded-full opacity-20"
        style={{ background: 'oklch(0.84 0.11 165)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/3 w-56 h-56 rounded-full opacity-15"
        style={{ background: 'oklch(0.93 0.14 90)' }}
        aria-hidden="true"
      />

      {/* Floating sprinkle dots */}
      {[
        { top: '15%', left: '8%', color: 'oklch(0.72 0.19 10)', size: 14 },
        { top: '30%', left: '5%', color: 'oklch(0.93 0.14 90)', size: 10 },
        { top: '70%', left: '12%', color: 'oklch(0.84 0.11 165)', size: 12 },
        { top: '20%', right: '6%', color: 'oklch(0.84 0.11 165)', size: 10 },
        { top: '80%', right: '10%', color: 'oklch(0.72 0.19 10)', size: 14 },
        { top: '60%', right: '5%', color: 'oklch(0.93 0.14 90)', size: 8 },
      ].map((dot, i) => (
        <div
          key={i}
          className="pointer-events-none absolute rounded-full"
          style={{
            top: dot.top,
            left: (dot as { left?: string }).left,
            right: (dot as { right?: string }).right,
            width: dot.size,
            height: dot.size,
            background: dot.color,
            opacity: 0.7,
          }}
          aria-hidden="true"
        />
      ))}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full grid lg:grid-cols-2 gap-12 items-center py-16">
        {/* Text */}
        <div className="text-center lg:text-left order-2 lg:order-1">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-bold mb-6 shadow-sm">
            <Star size={14} fill="currentColor" />
            <span>Freshly Made Every Day</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-primary leading-tight mb-6 text-balance">
            Life&apos;s Better
            <br />
            <span style={{ color: 'oklch(0.55 0.18 165)' }}>with Ice Cream!</span>
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
            Dive into a world of handcrafted scoops, dreamy sundaes, and legendary milkshakes — made with the finest
            ingredients and a whole lot of love.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#menu"
              className="px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-bold text-base shadow-lg hover:opacity-90 hover:scale-105 transition-all"
            >
              Explore Our Menu
            </a>
            <a
              href="#about"
              className="px-8 py-3.5 rounded-full border-2 border-primary text-primary font-bold text-base hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Our Story
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 flex gap-8 justify-center lg:justify-start">
            {[
              { value: '50+', label: 'Flavors' },
              { value: '10K+', label: 'Happy Customers' },
              { value: '5★', label: 'Rating' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-black text-primary">{s.value}</p>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
          <div
            className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full flex items-center justify-center shadow-2xl"
            style={{ background: 'oklch(0.96 0.04 10)' }}
          >
            <Image
              src="/images/hero-icecream.png"
              alt="Colorful ice cream cone with multiple scoops and sprinkles"
              width={400}
              height={400}
              priority
              className="object-contain drop-shadow-2xl scale-110 hover:scale-115 transition-transform duration-500"
            />
          </div>
          {/* Floating label */}
          <div className="absolute top-4 right-4 sm:top-8 sm:right-0 bg-accent text-accent-foreground px-4 py-2 rounded-2xl shadow-lg text-sm font-bold rotate-6">
            🍦 New Flavors!
          </div>
        </div>
      </div>
    </section>
  )
}
