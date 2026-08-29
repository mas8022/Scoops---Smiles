const flavors = [
  { name: 'Strawberry Dream', color: 'oklch(0.85 0.13 10)', text: 'oklch(0.35 0.12 10)', dot: 'oklch(0.65 0.22 10)' },
  { name: 'Mint Chocolate', color: 'oklch(0.92 0.08 165)', text: 'oklch(0.3 0.1 165)', dot: 'oklch(0.55 0.18 165)' },
  { name: 'Lemon Sorbet', color: 'oklch(0.96 0.1 90)', text: 'oklch(0.35 0.1 80)', dot: 'oklch(0.80 0.18 90)' },
  { name: 'Blueberry Swirl', color: 'oklch(0.88 0.09 265)', text: 'oklch(0.3 0.12 265)', dot: 'oklch(0.55 0.2 265)' },
  { name: 'Salted Caramel', color: 'oklch(0.93 0.08 55)', text: 'oklch(0.35 0.1 50)', dot: 'oklch(0.68 0.14 55)' },
  { name: 'Bubblegum Pop', color: 'oklch(0.92 0.08 330)', text: 'oklch(0.35 0.12 330)', dot: 'oklch(0.65 0.2 330)' },
  { name: 'Cookies & Cream', color: 'oklch(0.92 0 0)', text: 'oklch(0.25 0 0)', dot: 'oklch(0.35 0 0)' },
  { name: 'Mango Tango', color: 'oklch(0.95 0.1 65)', text: 'oklch(0.35 0.1 55)', dot: 'oklch(0.72 0.18 60)' },
  { name: 'Pistachio Bliss', color: 'oklch(0.92 0.07 140)', text: 'oklch(0.3 0.1 140)', dot: 'oklch(0.55 0.15 140)' },
  { name: 'Cherry Bomb', color: 'oklch(0.9 0.08 20)', text: 'oklch(0.3 0.12 15)', dot: 'oklch(0.55 0.22 18)' },
  { name: 'Vanilla Bean', color: 'oklch(0.97 0.04 85)', text: 'oklch(0.4 0.05 75)', dot: 'oklch(0.75 0.1 80)' },
  { name: 'Rocky Road', color: 'oklch(0.88 0.05 40)', text: 'oklch(0.3 0.07 35)', dot: 'oklch(0.45 0.1 35)' },
]

export default function FlavorsSection() {
  return (
    <section
      id="flavors"
      className="py-24"
      style={{ background: 'oklch(0.97 0.02 10)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-bold mb-4">
            50+ Flavors
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-primary mb-4 text-balance">
            Pick Your Favorite Scoop
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            From classic vanilla to adventurous new creations — we have a flavor for every mood and moment.
          </p>
        </div>

        {/* Flavor grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {flavors.map((f) => (
            <div
              key={f.name}
              className="group flex items-center gap-3 p-4 rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-200 shadow-sm hover:shadow-md"
              style={{ background: f.color }}
            >
              <span
                className="shrink-0 w-4 h-4 rounded-full shadow-sm"
                style={{ background: f.dot }}
              />
              <span className="text-sm font-bold leading-snug" style={{ color: f.text }}>
                {f.name}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <p className="text-muted-foreground mb-4 font-semibold">Can&apos;t decide? Try our Flavor Sampler!</p>
          <a
            href="#contact"
            className="inline-block px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-bold shadow-lg hover:opacity-90 hover:scale-105 transition-all"
          >
            Build Your Sampler
          </a>
        </div>
      </div>
    </section>
  )
}
