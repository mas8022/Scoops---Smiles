import { IceCream } from 'lucide-react'

export default function Footer() {
  return (
    <footer
      className="py-10 border-t border-border"
      style={{ background: 'oklch(0.97 0.02 10)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
            <IceCream size={16} />
          </span>
          <span className="font-display text-lg text-primary">Scoops &amp; Smiles</span>
        </div>

        {/* Links */}
        <nav className="flex flex-wrap gap-5 justify-center">
          {['Menu', 'Flavors', 'About', 'Gallery', 'Contact'].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
            >
              {l}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} Scoops &amp; Smiles. Made with 🍦
        </p>
      </div>
    </footer>
  )
}
