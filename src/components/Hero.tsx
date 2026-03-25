import { Phone, Star, ShieldCheck, Clock } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-20 md:pt-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-navy-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-1.5 mb-6">
              <ShieldCheck className="w-4 h-4 text-accent-400" />
              <span className="text-sm font-medium text-accent-300">
                Licensed & Insured Since 1996
              </span>
            </div>
          </div>

          <h1 className="animate-fade-in-up delay-100 font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-white leading-tight">
            Making Your Home Look{' '}
            <span className="text-accent-500">Better Than the Neighbors</span>
          </h1>

          <p className="animate-fade-in-up delay-200 mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Orlando's trusted painting contractor with 22+ years of experience.
            Interior, exterior, and commercial painting — no hidden fees, free quotes within one hour.
          </p>

          <div className="animate-fade-in-up delay-300 flex items-center justify-center gap-1.5 mt-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-5 h-5 ${i < 4 ? 'fill-amber-400 text-amber-400' : 'fill-amber-400/70 text-amber-400/70'}`} />
            ))}
            <span className="ml-2 text-white font-semibold">4.8</span>
            <span className="text-gray-500 mx-1">|</span>
            <span className="text-gray-400">210+ Reviews</span>
          </div>

          <div className="animate-fade-in-up delay-400 flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <a
              href="tel:+14075128249"
              className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors shadow-lg shadow-accent-500/30"
            >
              <Phone className="w-5 h-5" />
              Call (407) 512-8249
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 text-gray-300 hover:text-white font-semibold px-6 py-4 rounded-full border-2 border-white/10 hover:border-white/20 transition-colors"
            >
              View Services
            </a>
          </div>

          <div className="animate-fade-in-up delay-500 flex flex-wrap items-center justify-center gap-6 mt-12 pt-8 border-t border-white/5">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <ShieldCheck className="w-5 h-5 text-accent-500" />
              No Hidden Fees
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Clock className="w-5 h-5 text-accent-500" />
              Free Quote in 1 Hour
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <ShieldCheck className="w-5 h-5 text-accent-500" />
              No Down Payment
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
