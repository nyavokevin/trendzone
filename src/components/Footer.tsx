import Link from "next/link";
import { Instagram, Twitter, Facebook, Youtube, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#1a1a1a] text-white py-16 px-6 md:px-12">
      <div className="max-w-[90rem] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-3xl font-semibold mb-4">TrendZone</h3>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6 max-w-sm">
              Discover the latest in fashion and elevate your style with our curated collection of bold, contemporary pieces designed for the modern trendsetter.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-zinc-700 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-zinc-700 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-zinc-700 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-zinc-700 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/shop" className="text-zinc-400 hover:text-white transition-colors text-sm">Shop All</Link></li>
              <li><Link href="/shop" className="text-zinc-400 hover:text-white transition-colors text-sm">New Arrivals</Link></li>
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Best Sellers</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Sale</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">About Us</a></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Customer Care</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Contact Us</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Shipping Info</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Returns & Exchanges</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">FAQ</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Size Guide</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-zinc-400 text-sm">
                <Mail className="w-4 h-4" />
                hello@trendzone.com
              </li>
              <li className="flex items-center gap-2 text-zinc-400 text-sm">
                <Phone className="w-4 h-4" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-start gap-2 text-zinc-400 text-sm">
                <MapPin className="w-4 h-4 mt-0.5" />
                123 Fashion Ave<br />New York, NY 10001
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-zinc-800 pt-10 pb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h4 className="font-semibold text-lg mb-2">Subscribe to our newsletter</h4>
              <p className="text-zinc-400 text-sm">Get 10% off your first order when you sign up</p>
            </div>
            <div className="flex gap-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-zinc-800 border-none rounded-full px-5 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 w-64"
              />
              <button className="bg-yellow-500 text-black font-semibold px-6 py-3 rounded-full hover:bg-yellow-400 transition-colors text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-zinc-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-xs">© 2024 TrendZone. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-zinc-500 hover:text-white transition-colors text-xs">Privacy Policy</a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors text-xs">Terms of Service</a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors text-xs">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
