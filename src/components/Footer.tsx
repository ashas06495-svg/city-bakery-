import { Cake, Instagram, Facebook, MapPin, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, NAVIGATION_LINKS } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-bakery-brown text-white py-20 px-6 pt-32 mt-[-64px] rounded-t-[80px] relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-bakery-orange rounded-full flex items-center justify-center text-white shadow-lg">
                <Cake size={24} />
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight">
                CITY <span className="text-bakery-orange">BAKERY</span>
              </span>
            </div>
            <p className="text-white/60 leading-relaxed font-body">
              {BUSINESS_INFO.tagline}. Making every special moment sweeter for the people of Behror since inception.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-bakery-orange transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-bakery-orange transition-colors">
                <Facebook size={20} />
              </a>
              <a href={`https://wa.me/${BUSINESS_INFO.phone.replace(/\s+/g, '')}`} className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-bakery-orange transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8 font-heading">Quick Links</h4>
            <ul className="space-y-4">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/60 hover:text-bakery-orange transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-bakery-orange rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8 font-heading">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin size={20} className="text-bakery-orange flex-shrink-0" />
                <span className="text-white/60 text-sm leading-relaxed">{BUSINESS_INFO.location}</span>
              </li>
              <li className="flex gap-4">
                <Phone size={20} className="text-bakery-orange flex-shrink-0" />
                <span className="text-white/60">{BUSINESS_INFO.phone}</span>
              </li>
              <li className="flex gap-4">
                <MessageCircle size={20} className="text-bakery-orange flex-shrink-0" />
                <span className="text-white/60">WhatsApp Orders Available</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8 font-heading">Newsletter</h4>
            <p className="text-white/60 mb-6 text-sm">Subscribe for festival special offers and new designs.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-bakery-orange transition-colors placeholder:text-white/20"
              />
              <button className="mt-4 w-full bg-bakery-orange text-white py-3 rounded-xl font-bold shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-sm">
          <p>© 2024 City Bakery. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
