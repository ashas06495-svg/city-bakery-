import { motion } from 'motion/react';
import { MessageCircle, Star, Cake, Clock, Users } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

export default function Hero() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phone.replace(/\s+/g, '')}?text=Hello%20City%20Bakery%20👋%0AI%20want%20to%20order%20a%20cake.`;

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-bakery-yellow/10 rounded-l-[100px] -z-10" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-bakery-orange/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 bg-bakery-orange/10 text-bakery-orange px-4 py-1.5 rounded-full w-fit mb-6">
            <Star size={16} fill="currentColor" />
            <span className="text-sm font-bold">{BUSINESS_INFO.rating} Star Service</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] text-bakery-brown mb-6">
            Celebrate Every <span className="text-bakery-orange">Moment</span> with Delicious Cakes
          </h1>
          <p className="text-lg md:text-xl text-bakery-brown/70 mb-10 leading-relaxed max-w-lg">
            Freshly baked cakes, pastries, and custom celebration cakes crafted with love in Behror.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-bakery-orange text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-bakery-orange/20 hover:scale-105 transition-transform flex items-center gap-2"
            >
              <MessageCircle size={24} />
              Order on WhatsApp
            </a>
            <a
              href="#cakes"
              className="bg-white text-bakery-brown border-2 border-bakery-brown/10 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-bakery-brown hover:text-white transition-all"
            >
              Explore Cakes
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6">
            <div className="flex flex-col gap-2">
              <div className="w-10 h-10 bg-bakery-yellow/20 rounded-full flex items-center justify-center text-bakery-orange">
                <Cake size={20} />
              </div>
              <span className="text-xs font-bold text-bakery-brown/60 uppercase tracking-wider">Fresh Daily</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="w-10 h-10 bg-bakery-yellow/20 rounded-full flex items-center justify-center text-bakery-orange">
                <Users size={20} />
              </div>
              <span className="text-xs font-bold text-bakery-brown/60 uppercase tracking-wider">Custom Style</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="w-10 h-10 bg-bakery-yellow/20 rounded-full flex items-center justify-center text-bakery-orange">
                <Clock size={20} />
              </div>
              <span className="text-xs font-bold text-bakery-brown/60 uppercase tracking-wider">Fast Service</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, type: 'spring' }}
          className="relative"
        >
          {/* Main Hero Image */}
          <div className="relative z-10 rounded-[60px] overflow-hidden shadow-2xl border-8 border-white">
            <img
              src="/src/assets/images/hero_cake_celebration_1778914999330.png"
              alt="Celebration Cake"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Floating UI Elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-10 -right-10 z-20 bg-white p-4 rounded-3xl shadow-2xl border border-bakery-orange/10 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
              <Star size={24} fill="currentColor" />
            </div>
            <div>
              <p className="text-xs text-bakery-brown/50 font-bold uppercase tracking-tighter">Google Rating</p>
              <p className="text-lg font-bold text-bakery-brown">4.8 Stars</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-10 -left-10 z-20 bg-white p-4 rounded-3xl shadow-2xl border border-bakery-orange/10 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-bakery-orange/10 rounded-2xl flex items-center justify-center text-bakery-orange">
              <Cake size={24} />
            </div>
            <div>
              <p className="text-xs text-bakery-brown/50 font-bold uppercase tracking-tighter">Daily Orders</p>
              <p className="text-lg font-bold text-bakery-brown">50+ Delighted</p>
            </div>
          </motion.div>

          {/* Glowing Particle Effects */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-bakery-orange/20 blur-[120px] rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
