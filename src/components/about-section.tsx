import { Heart, Leaf, Award, Smile } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Made with Love',
    desc: 'Every scoop is handcrafted by our passionate team with recipes passed down through generations.',
    bg: 'oklch(0.95 0.04 10)',
    color: 'oklch(0.65 0.22 10)',
  },
  {
    icon: Leaf,
    title: 'Natural Ingredients',
    desc: 'We source only the freshest, highest-quality natural ingredients from local farms.',
    bg: 'oklch(0.95 0.04 165)',
    color: 'oklch(0.55 0.18 165)',
  },
  {
    icon: Award,
    title: 'Award Winning',
    desc: 'Recognized as the city&apos;s best ice cream cafe for 5 years running by Food & Flavor Magazine.',
    bg: 'oklch(0.96 0.06 90)',
    color: 'oklch(0.70 0.18 80)',
  },
  {
    icon: Smile,
    title: 'Pure Joy',
    desc: 'Our mission is simple: make every customer leave with a smile on their face.',
    bg: 'oklch(0.95 0.04 265)',
    color: 'oklch(0.55 0.2 265)',
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-bold mb-6">
              Our Story
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-primary mb-6 text-balance leading-tight">
              A Sweet Journey Since 2010
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              Scoops &amp; Smiles was born from a simple belief: ice cream has the power to make any day better.
              What started as a tiny cart at the local market has grown into the happiest cafe in town, serving
              over 10,000 smiling customers every month.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We combine traditional recipes with modern creativity, using only the finest seasonal fruits,
              Belgian chocolate, and locally sourced dairy to create flavors you won&apos;t find anywhere else.
            </p>
            <a
              href="#contact"
              className="inline-block px-7 py-3 rounded-full bg-primary text-primary-foreground font-bold shadow-lg hover:opacity-90 hover:scale-105 transition-all"
            >
              Visit Us Today
            </a>
          </div>

          {/* Right: value cards */}
          <div className="grid grid-cols-2 gap-4">
            {values.map((v) => (
              <div
                key={v.title}
                className="p-5 rounded-3xl flex flex-col gap-3 hover:scale-105 transition-transform duration-200"
                style={{ background: v.bg }}
              >
                <span
                  className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm"
                  style={{ background: v.color }}
                >
                  <v.icon size={20} color="white" />
                </span>
                <h3 className="font-bold text-sm text-foreground">{v.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
