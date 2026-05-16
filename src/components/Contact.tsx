import { motion } from 'motion/react';
import { MapPin, Phone, Clock, MessageCircle, Send, Instagram, Facebook } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

export default function Contact() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phone.replace(/\s+/g, '')}?text=Hello%20City%20Bakery%20👋%0AI%20have%20an%20inquiry.`;

  return (
    <section id="contact" className="py-24 px-6 bg-bakery-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <span className="text-bakery-orange font-bold uppercase tracking-widest text-sm mb-4 block">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl font-bold text-bakery-brown mb-10 leading-tight">
              Ready for <span className="text-bakery-orange">Sweet</span> Memories? Visit Us Today!
            </h2>

            <div className="space-y-8 mb-12">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-bakery-orange shadow-lg flex-shrink-0 group-hover:bg-bakery-orange group-hover:text-white transition-all">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-bakery-brown mb-2 tracking-tight">Our Location</h4>
                  <p className="text-bakery-brown/60 leading-relaxed max-w-xs">{BUSINESS_INFO.location}</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-bakery-orange shadow-lg flex-shrink-0 group-hover:bg-bakery-orange group-hover:text-white transition-all">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-bakery-brown mb-2 tracking-tight">Call or WhatsApp</h4>
                  <p className="text-bakery-brown/60 leading-relaxed">{BUSINESS_INFO.phone}</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-bakery-orange shadow-lg flex-shrink-0 group-hover:bg-bakery-orange group-hover:text-white transition-all">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-bakery-brown mb-2 tracking-tight">Opening Hours</h4>
                  <p className="text-bakery-brown/60 leading-relaxed">{BUSINESS_INFO.openingHours}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="p-4 bg-white rounded-2xl text-bakery-orange shadow-md hover:scale-110 transition-transform">
                <MessageCircle size={24} />
              </a>
              <a href="#" className="p-4 bg-white rounded-2xl text-pink-600 shadow-md hover:scale-110 transition-transform">
                <Instagram size={24} />
              </a>
              <a href="#" className="p-4 bg-white rounded-2xl text-blue-600 shadow-md hover:scale-110 transition-transform">
                <Facebook size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-10 rounded-[50px] shadow-2xl border border-bakery-brown/5"
          >
            <h3 className="text-2xl font-bold text-bakery-brown mb-8 tracking-tight">Send a Quick Inquiry</h3>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-bakery-brown/40 uppercase tracking-wider ml-1">Your Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-bakery-cream p-4 rounded-2xl border border-transparent focus:border-bakery-orange focus:bg-white outline-none transition-all placeholder:text-bakery-brown/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-bakery-brown/40 uppercase tracking-wider ml-1">Mobile Number</label>
                <input 
                  type="tel" 
                  placeholder="+91 00000 00000" 
                  className="w-full bg-bakery-cream p-4 rounded-2xl border border-transparent focus:border-bakery-orange focus:bg-white outline-none transition-all placeholder:text-bakery-brown/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-bakery-brown/40 uppercase tracking-wider ml-1">Message</label>
                <textarea 
                  rows={4} 
                  placeholder="I want to order a theme cake for my son..." 
                  className="w-full bg-bakery-cream p-4 rounded-2xl border border-transparent focus:border-bakery-orange focus:bg-white outline-none transition-all placeholder:text-bakery-brown/20 resize-none"
                />
              </div>
              <button className="w-full bg-bakery-orange text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-bakery-orange/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
                <Send size={20} />
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
        
        {/* Google Maps Placeholder */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 w-full h-[400px] bg-white rounded-[50px] shadow-lg overflow-hidden border-8 border-white p-1"
        >
          <div className="w-full h-full bg-bakery-yellow/10 flex flex-col items-center justify-center gap-4">
             <MapPin size={48} className="text-bakery-orange animate-bounce" />
             <p className="font-bold text-bakery-brown/60">Find us near Old Bus Stand, Behror</p>
             <a href={BUSINESS_INFO.googleMapsLink} className="text-bakery-orange underline font-bold">Open in Google Maps</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
