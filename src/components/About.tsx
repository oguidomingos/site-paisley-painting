import { Users, Clock, Award, MapPin } from 'lucide-react'

const stats = [
  { icon: Clock, value: '22+', label: 'Years Experience' },
  { icon: Award, value: '4.8', label: 'Star Rating' },
  { icon: Users, value: '210+', label: 'Happy Clients' },
  { icon: MapPin, value: '15+', label: 'Cities Served' },
]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-navy-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-navy-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">
              About Paisley Painting
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-white leading-tight">
              Orlando's Trusted Painting Professionals
            </h2>
            <div className="mt-6 space-y-4 text-gray-400 leading-relaxed">
              <p>
                Founded by William Paisley with over 22 years of hands-on painting
                experience, Paisley Painting has been Central Florida's go-to
                painting contractor since 1996. We're a family-owned business that
                takes pride in every brushstroke.
              </p>
              <p>
                Our commitment is simple: transparent pricing with no hidden fees,
                free quotes delivered within one hour, and no down payment required.
                We believe in earning your trust through exceptional work, not
                upfront charges.
              </p>
              <p>
                Serving Orlando, Winter Park, Windermere, Lake Nona, Ocoee,
                Altamonte Springs, and 15+ cities across Central Florida. Licensed,
                insured, and dedicated to making your property look its absolute best.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="animate-scale-in bg-navy-800/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/5"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <stat.icon className="w-8 h-8 text-accent-500 mx-auto mb-3" />
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
