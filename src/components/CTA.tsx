import { Phone, MapPin, Mail } from 'lucide-react'

export default function CTA() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-gradient-to-br from-accent-500 to-accent-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.1),transparent_50%)]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
          Ready to Transform Your Property?
        </h2>
        <p className="mt-6 text-accent-100 text-lg max-w-2xl mx-auto">
          Get a free quote within one hour. No hidden fees, no down payment —
          just professional results backed by 210+ five-star reviews.
        </p>

        <a
          href="tel:+14075128249"
          className="inline-flex items-center gap-3 bg-navy-900 text-white hover:bg-navy-800 font-bold px-10 py-5 rounded-full text-xl mt-10 transition-colors shadow-2xl shadow-black/20"
        >
          <Phone className="w-6 h-6" />
          (407) 512-8249
        </a>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 mt-12 text-accent-100">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            <span>Orlando, FL & Central Florida</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5" />
            <span>paisleypainting@gmail.com</span>
          </div>
        </div>
      </div>
    </section>
  )
}
