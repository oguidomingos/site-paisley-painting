export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/5 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent-500 flex items-center justify-center">
                <span className="text-white font-bold">P</span>
              </div>
              <span className="font-bold text-lg text-white">
                Paisley Painting
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Orlando's trusted painting contractor since 1996.
              Licensed, insured, and committed to excellence.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="hover:text-accent-400 transition-colors">Interior Painting</a></li>
              <li><a href="#services" className="hover:text-accent-400 transition-colors">Exterior Painting</a></li>
              <li><a href="#services" className="hover:text-accent-400 transition-colors">Commercial Painting</a></li>
              <li><a href="#services" className="hover:text-accent-400 transition-colors">Deck Staining</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-accent-400 transition-colors">About Us</a></li>
              <li><a href="#reviews" className="hover:text-accent-400 transition-colors">Reviews</a></li>
              <li><a href="#faq" className="hover:text-accent-400 transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-accent-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:+14075128249" className="hover:text-accent-400 transition-colors">
                  (407) 512-8249
                </a>
              </li>
              <li>33 E Robinson St, Suite 226</li>
              <li>Orlando, FL 32801</li>
              <li>paisleypainting@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Paisley Painting. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
