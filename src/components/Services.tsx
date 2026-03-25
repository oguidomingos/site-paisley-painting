import { Home, Building2, Paintbrush, Droplets, Palette, Warehouse } from 'lucide-react'

const services = [
  {
    icon: Home,
    title: 'Interior Painting',
    description:
      'Transform your living spaces with expert interior painting. Walls, ceilings, trim, and accent walls — precise prep and clean lines every time.',
  },
  {
    icon: Paintbrush,
    title: 'Exterior Painting',
    description:
      'Protect and beautify your home with professional exterior painting. We handle surface prep, priming, and multi-coat application for lasting results.',
  },
  {
    icon: Building2,
    title: 'Commercial Painting',
    description:
      'Office buildings, retail spaces, and commercial properties. Minimal disruption to your business with flexible scheduling and efficient crews.',
  },
  {
    icon: Palette,
    title: 'Color Consultation',
    description:
      'Not sure what colors to choose? Our experienced team helps you select the perfect palette to match your vision and boost curb appeal.',
  },
  {
    icon: Droplets,
    title: 'Stucco & Repair',
    description:
      'Expert stucco painting and surface repair preparation. We fix cracks, patch damage, and ensure a flawless finish that lasts for years.',
  },
  {
    icon: Warehouse,
    title: 'Deck Staining',
    description:
      'Revitalize your deck with professional staining and sealing. We restore weathered wood and protect it from Florida\'s sun and rain.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-white">
            Professional Painting for Every Project
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            From residential interiors to commercial buildings, we deliver flawless results with 22+ years of expertise.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="animate-scale-in group relative bg-navy-800/50 hover:bg-navy-800 rounded-2xl p-8 border border-white/5 hover:border-accent-500/20 hover:shadow-xl hover:shadow-accent-500/5 transition-all duration-300"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center mb-5 group-hover:bg-accent-500 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-accent-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
