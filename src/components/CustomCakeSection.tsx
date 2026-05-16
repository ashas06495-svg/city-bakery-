import { motion } from 'motion/react';
import { CheckCircle2, MessageCircle, Heart, Star, Palette, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const CUSTOM_TYPES = [
  { icon: Star, title: 'Birthday Cakes', desc: 'Themed cakes from simple to 3D designs.' },
  { icon: Heart, title: 'Anniversary Cakes', desc: 'Elegant and romantic designs for your special day.' },
  { icon: Palette, title: 'Theme Cakes', desc: 'Cartoons, movies, sports or any hobby themes.' },
  { icon: Sparkles, title: 'Festival Cakes', desc: 'Special designs for Janmashtami, Holi, and more.' },
];

export default function CustomCakeSection() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phone.replace(/\s+/g, '')}?text=Hello%20City%20Bakery%20👋%0AI%20want%20to%20place%20a%20custom%20order.`;

  return (
    <section id="custom-orders" className="py-24 px-6 bg-bakery-cream relative overflow-hidden">
      <div className="absolute top-20 right-0 w-64 h-64 bg-bakery-yellow/20 blur-[100px] rounded-full" />
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-bakery-orange/10 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-bakery-orange font-bold uppercase tracking-widest text-sm mb-4 block">Personalized Perfection</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-bakery-brown leading-tight mb-8">
              Made Specially for Your <span className="text-bakery-orange">Celebrations</span>.
            </h2>
            <p className="text-lg text-bakery-brown/70 mb-10 leading-relaxed max-w-lg">
              Every celebration is unique, and so should be your cake. Our custom designs combine artistic flair with heavenly taste.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {CUSTOM_TYPES.map((type, index) => (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-6 rounded-[30px] border border-bakery-brown/5 shadow-sm hover:shadow-premium transition-all group"
                >
                  <div className="w-12 h-12 bg-bakery-orange/10 rounded-2xl flex items-center justify-center text-bakery-orange mb-4 group-hover:bg-bakery-orange group-hover:text-white transition-colors">
                    <type.icon size={24} />
                  </div>
                  <h4 className="font-bold text-bakery-brown mb-2">{type.title}</h4>
                  <p className="text-xs text-bakery-brown/50 leading-relaxed">{type.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="space-y-4 mb-10">
              {['100% Eggless Options', 'Any Flavor or Design', 'Photo Cakes Available', 'Home Delivery in Behror'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-green-500" />
                  <span className="font-medium text-bakery-brown">{item}</span>
                </div>
              ))}
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-bakery-orange text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl shadow-bakery-orange/30 hover:scale-105 transition-transform"
            >
              <MessageCircle size={28} />
              Customize Your Cake
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-[60px] overflow-hidden shadow-2xl border-8 border-white p-2 bg-white">
              <img
                src="/src/assets/images/custom_cake_showcase_1778915036846.png"
                alt="Custom Cake Design"
                className="w-full h-auto rounded-[50px] object-cover"
              />
            </div>

            {/* Emotional Overlay Card */}
            <div className="absolute -bottom-10 -right-4 md:-right-10 bg-white/90 backdrop-blur p-8 rounded-[40px] shadow-2xl border border-white/20 max-w-xs">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={16} fill="#FF8400" className="text-bakery-orange" />
                ))}
              </div>
              <p className="text-bakery-brown leading-relaxed italic mb-4">
                "The customized theme cake for our son's first birthday was beyond our expectations. Simply magical!"
              </p>
              <p className="font-bold text-bakery-brown/40 text-sm italic">— Happy Customer</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
