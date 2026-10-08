import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  ShieldCheck,
  Truck,
  RefreshCw,
  CreditCard,
  Anchor,
  Sun
} from 'lucide-react'

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-slate-950 via-slate-900 to-cyan-950 text-slate-300 border-t border-slate-800 relative overflow-hidden">
      {/* Wave glow background decoration */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container-custom py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 to-primary-600 p-0.5 shadow-md shadow-cyan-500/20 overflow-hidden">
                <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center overflow-hidden p-0.5">
                  <img src="/logo.png" alt="DryFish Store Logo" className="w-full h-full object-contain" />
                </div>
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                DryFish<span className="text-cyan-400">Store</span>
              </span>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              India's premier coastal marketplace for 100% sun-dried, hygienically processed, and vacuum-sealed authentic sea dry fish.
            </p>

            <div className="flex items-center gap-2.5 pt-2">
              <a href="#" className="p-2.5 bg-slate-800/80 hover:bg-cyan-600 hover:text-white rounded-xl text-slate-400 transition-all border border-slate-700/50">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-slate-800/80 hover:bg-cyan-600 hover:text-white rounded-xl text-slate-400 transition-all border border-slate-700/50">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-slate-800/80 hover:bg-cyan-600 hover:text-white rounded-xl text-slate-400 transition-all border border-slate-700/50">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-slate-800/80 hover:bg-cyan-600 hover:text-white rounded-xl text-slate-400 transition-all border border-slate-700/50">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <Anchor className="w-4 h-4 text-cyan-400" /> Explore Store
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/products" className="hover:text-cyan-400 transition-colors">All Products</Link></li>
              <li><Link to="/products?category=1" className="hover:text-cyan-400 transition-colors">Dried Prawns & Shrimps</Link></li>
              <li><Link to="/products?category=2" className="hover:text-cyan-400 transition-colors">Dried Pomfret & Fish</Link></li>
              <li><Link to="/products?category=3" className="hover:text-cyan-400 transition-colors">Bombay Duck (Bombil)</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <Sun className="w-4 h-4 text-amber-400" /> Quality & Service
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/faq" className="hover:text-cyan-400 transition-colors">FAQ & Sourcing Info</Link></li>
              <li><Link to="/shipping" className="hover:text-cyan-400 transition-colors">Coastal Express Shipping</Link></li>
              <li><Link to="/returns" className="hover:text-cyan-400 transition-colors">Returns & Fresh Guarantee</Link></li>
              <li><Link to="/privacy" className="hover:text-cyan-400 transition-colors">Privacy & Security</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Coastal Headquarters</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                <span>Fisheries Wharf, Marine Drive, Coastal Boulevard, Mumbai - 400001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span className="font-semibold text-slate-200">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>support@dryfishstore.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Feature Badges Grid */}
        <div className="border-t border-slate-800/80 pt-8 mt-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 p-3 bg-slate-900/60 border border-slate-800 rounded-2xl">
              <ShieldCheck className="w-7 h-7 text-cyan-400 flex-shrink-0" />
              <div>
                <p className="text-white font-bold text-sm">100% Organic & Clean</p>
                <p className="text-xs text-slate-400">Hygienic traditional process</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-900/60 border border-slate-800 rounded-2xl">
              <Truck className="w-7 h-7 text-cyan-400 flex-shrink-0" />
              <div>
                <p className="text-white font-bold text-sm">All-India Delivery</p>
                <p className="text-xs text-slate-400">Free delivery above ₹499</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-900/60 border border-slate-800 rounded-2xl">
              <RefreshCw className="w-7 h-7 text-cyan-400 flex-shrink-0" />
              <div>
                <p className="text-white font-bold text-sm">7-Day Guarantee</p>
                <p className="text-xs text-slate-400">Freshness assurance</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-900/60 border border-slate-800 rounded-2xl">
              <CreditCard className="w-7 h-7 text-cyan-400 flex-shrink-0" />
              <div>
                <p className="text-white font-bold text-sm">Secure Payment</p>
                <p className="text-xs text-slate-400">UPI, Cards & Netbanking</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-slate-800/80 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {new Date().getFullYear()} DryFishStore Direct. Sourced with passion from ocean fishermen.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-300">Terms of Service</Link>
            <Link to="/admin/login" className="hover:text-cyan-400 font-semibold">Admin Access</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

