import Image from 'next/image'

const items = [
  {
    id: 1,
    name: 'Triple Scoop Cone',
    description: 'Three generous scoops of your favorite flavors, stacked high in a crispy waffle cone.',
    price: '$5.99',
    image: '/images/hero-icecream.png',
    badge: 'Best Seller',
    badgeColor: 'oklch(0.65 0.22 10)',
    bgColor: 'oklch(0.97 0.03 10)',
  },
  {
    id: 2,
    name: 'Rainbow Sundae',
    description: 'Layers of ice cream, hot fudge, rainbow sprinkles, and a cherry on top.',
    price: '$7.49',
    image: '/images/sundae.png',
    badge: 'Fan Favorite',
    badgeColor: 'oklch(0.60 0.18 165)',
    bgColor: 'oklch(0.97 0.03 165)',
  },
  {
    id: 3,
    name: 'Berry Milkshake',
    description: 'Thick, creamy strawberry milkshake blended to perfection with real berries.',
    price: '$6.99',
    image: '/images/milkshake.png',
    badge: 'New',
    badgeColor: 'oklch(0.60 0.18 265)',
    bgColor: 'oklch(0.97 0.03 265)',
  },
  {
    id: 4,
    name: 'Bubble Waffle',
    description: 'Hong Kong-style bubble waffle filled with scoops, fresh fruit, and colorful drizzle.',
    price: '$9.99',
    image: '/images/waffle.png',
    badge: 'Chef Special',
    badgeColor: 'oklch(0.65 0.14 55)',
    bgColor: 'oklch(0.97 0.03 55)',
  },
]

export default function MenuSection() {
  return (
    <section id="menu" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-bold mb-4">
            Our Menu
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-primary mb-4 text-balance">
            Something Sweet for Everyone
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            From classic cones to wild creations — every bite is crafted to bring you joy.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="group rounded-3xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
            >
              {/* Image area */}
              <div
                className="relative h-52 flex items-center justify-center p-4"
                style={{ background: item.bgColor }}
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={220}
                  height={220}
                  className="object-contain h-44 w-44 group-hover:scale-110 transition-transform duration-500 drop-shadow-lg"
                />
                {/* Badge */}
                <span
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white shadow-md"
                  style={{ background: item.badgeColor }}
                >
                  {item.badge}
                </span>
              </div>

              {/* Info */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-base text-foreground mb-1">{item.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-black text-primary">{item.price}</span>
                  <button
                    className="px-4 py-1.5 rounded-full text-sm font-bold text-primary-foreground shadow-md hover:opacity-90 active:scale-95 transition-all"
                    style={{ background: item.badgeColor }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-12">
          <a
            href="#flavors"
            className="inline-block px-8 py-3.5 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-primary-foreground transition-all"
          >
            View All Flavors →
          </a>
        </div>
      </div>
    </section>
  )
}
