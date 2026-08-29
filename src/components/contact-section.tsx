'use client'

import { MapPin, Clock, Phone, Share2, Link, AtSign } from 'lucide-react'

const hours = [
  { day: 'Mon – Thu', time: '11:00 AM – 9:00 PM' },
  { day: 'Fri – Sat', time: '11:00 AM – 11:00 PM' },
  { day: 'Sunday', time: '12:00 PM – 8:00 PM' },
]

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-bold mb-4">
            Find Us
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-primary mb-4 text-balance">
            Come Visit & Indulge!
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            We&apos;d love to scoop happiness for you. Stop by our cafe or reach out — we&apos;re always happy to help!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Info card */}
          <div className="rounded-3xl p-8 flex flex-col gap-7 shadow-sm" style={{ background: 'oklch(0.97 0.03 10)' }}>
            <div className="flex gap-4 items-start">
              <span
                className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
                style={{ background: 'oklch(0.65 0.22 10)' }}
              >
                <MapPin size={20} color="white" />
              </span>
              <div>
                <h3 className="font-bold text-foreground mb-1">Our Location</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  42 Sweet Street, Sugar Lane<br />
                  Downtown, City Center, CA 90210
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <span
                className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
                style={{ background: 'oklch(0.55 0.18 165)' }}
              >
                <Clock size={20} color="white" />
              </span>
              <div>
                <h3 className="font-bold text-foreground mb-2">Opening Hours</h3>
                <div className="flex flex-col gap-1.5">
                  {hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-4 text-sm">
                      <span className="font-semibold text-foreground">{h.day}</span>
                      <span className="text-muted-foreground">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <span
                className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
                style={{ background: 'oklch(0.70 0.18 80)' }}
              >
                <Phone size={20} color="white" />
              </span>
              <div>
                <h3 className="font-bold text-foreground mb-1">Call Us</h3>
                <a href="tel:+15551234567" className="text-sm text-primary font-semibold hover:underline">
                  +1 (555) 123-4567
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3 pt-2">
              {[
                { Icon: AtSign, color: 'oklch(0.65 0.22 10)', label: 'Instagram' },
                { Icon: Link, color: 'oklch(0.55 0.2 265)', label: 'LinkedIn' },
                { Icon: Share2, color: 'oklch(0.55 0.18 225)', label: 'Twitter' },
              ].map(({ Icon, color, label }, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                  style={{ background: color }}
                  aria-label={label}
                >
                  <Icon size={18} color="white" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <form
            className="rounded-3xl p-8 flex flex-col gap-5 shadow-sm border border-border bg-card"
            onSubmit={(e) => e.preventDefault()}
          >
            <h3 className="font-bold text-xl text-foreground">Send Us a Message</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-semibold text-foreground">Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="px-4 py-2.5 rounded-xl border border-border bg-background text-sm outline-none focus:ring-2 focus:ring-primary/30 transition"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-semibold text-foreground">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  className="px-4 py-2.5 rounded-xl border border-border bg-background text-sm outline-none focus:ring-2 focus:ring-primary/30 transition"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="subject" className="text-sm font-semibold text-foreground">Subject</label>
              <input
                id="subject"
                type="text"
                placeholder="e.g. Party reservation, catering inquiry..."
                className="px-4 py-2.5 rounded-xl border border-border bg-background text-sm outline-none focus:ring-2 focus:ring-primary/30 transition"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-sm font-semibold text-foreground">Message</label>
              <textarea
                id="message"
                rows={4}
                placeholder="Tell us how we can make your day sweeter..."
                className="px-4 py-2.5 rounded-xl border border-border bg-background text-sm outline-none focus:ring-2 focus:ring-primary/30 transition resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-primary text-primary-foreground font-bold shadow-lg hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Send Message 🍦
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
