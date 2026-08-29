'use client'

import { useState } from 'react'
import { Menu, X, IceCream } from 'lucide-react'

const links = ['Menu', 'Flavors', 'About', 'Gallery', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-md group-hover:scale-110 transition-transform">
            <IceCream size={20} />
          </span>
          <span className="font-display text-xl text-primary leading-none">Scoops&nbsp;&amp;&nbsp;Smiles</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-sm font-semibold text-foreground/70 hover:text-primary transition-colors"
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-md hover:opacity-90 transition-opacity"
          >
            Order Now
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border bg-background px-4 pb-4 pt-2 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-sm font-semibold text-foreground/70 hover:text-primary transition-colors py-1"
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-bold text-center shadow-md"
          >
            Order Now
          </a>
        </div>
      )}
    </header>
  )
}
