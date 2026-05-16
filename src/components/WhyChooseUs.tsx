import { motion } from 'motion/react';
import { ChefHat, Leaf, Wallet, Truck, HeartHandshake, Smile } from 'lucide-react';

const REASONS = [
  {
    icon: ChefHat,
    title: 'Freshly Baked Daily',
    desc: 'Everything is baked fresh in our kitchen every single morning.'
  },
  {
    icon: Leaf,
    title: 'Pure Ingredients',
    desc: 'We use premium quality ingredients, ensuring the best taste and health.'
  },
  {
    icon: Wallet,
    title: 'Affordable Pricing',
    desc: 'Premium quality cakes that fit every budget without compromising quality.'
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    desc: 'Timely and safe delivery at your doorstep across Behror.'
  },
  {
    icon: HeartHandshake,
    title: 'Custom Designs',
    desc: 'We bring your imagination to life with personalized cake artistry.'
  },
  {
    icon: Smile,
    title: 'Friendly Staff',
    desc: 'Warm customer service focused on making your celebration special.'
  }
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-bakery-orange font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            Why Choose City Bakery
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-bakery-brown mb-6"
          >
            Taste the Quality in Every Bite
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REASONS.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-bakery-cream p-10 rounded-[40px] border border-bakery-brown/5 hover-lift group"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-bakery-orange shadow-lg mb-8 group-hover:bg-bakery-orange group-hover:text-white transition-all duration-300">
                <reason.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold text-bakery-brown mb-4">{reason.title}</h3>
              <p className="text-bakery-brown/60 leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
