import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Jessica R.',
    text: 'Stellar communication, exceptional craftsmanship, and great customer service. William and his team transformed our home interior beyond what we imagined.',
    rating: 5,
  },
  {
    name: 'Michael T.',
    text: 'Got a quote within an hour of calling and the price was exactly as promised — no surprises. The exterior of our house looks brand new. Highly recommended.',
    rating: 5,
  },
  {
    name: 'Linda S.',
    text: 'Third painter we tried in Orlando and by far the best. They prepped everything meticulously, covered our furniture, and left the place spotless after.',
    rating: 5,
  },
  {
    name: 'Carlos M.',
    text: 'Used them for our office building repaint. They worked around our schedule with zero disruption to business. Professional team from start to finish.',
    rating: 5,
  },
  {
    name: 'Sarah K.',
    text: 'The color consultation was a game changer. They helped us pick the perfect palette for our stucco home and the result is absolutely stunning.',
    rating: 5,
  },
  {
    name: 'Robert D.',
    text: 'No down payment sold me, but the quality of work made me a customer for life. Our deck staining looks incredible and they finished ahead of schedule.',
    rating: 5,
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-white">
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-2 text-white font-semibold">4.8</span>
            <span className="text-gray-500 mx-1">from</span>
            <span className="text-gray-300 font-semibold">210+ reviews</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className="animate-fade-in-up bg-navy-800/50 rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-colors"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <Quote className="w-8 h-8 text-accent-500/30 mb-4" />
              <p className="text-gray-300 leading-relaxed text-sm mb-5">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-500/10 flex items-center justify-center">
                    <span className="text-accent-400 font-bold text-sm">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <span className="font-semibold text-gray-200 text-sm">{review.name}</span>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
