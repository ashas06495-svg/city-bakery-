import { motion } from 'motion/react';
import { MessageCircle, ShoppingCart } from 'lucide-react';
import { FEATURED_PRODUCTS, BUSINESS_INFO } from '../constants';

export default function FeaturedCakes() {
  return (
    <section id="cakes" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="max-w-xl"
          >
            <span className="text-bakery-orange font-bold uppercase tracking-widest text-sm mb-4 block">Our Bestsellers</span>
            <h2 className="text-4xl md:text-5xl font-bold text-bakery-brown leading-tight">
              Delicious Creations Baked with Love
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-bakery-brown/60 text-lg max-w-xs"
          >
            Browse our wide selection of fresh cakes, from classic chocolates to exotic fruit delights.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {FEATURED_PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-bakery-cream rounded-[40px] p-5 shadow-premium hover:shadow-2xl transition-all duration-500 border border-bakery-brown/5 relative"
            >
              <div className="relative h-64 rounded-[32px] overflow-hidden mb-6 bg-white">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-bakery-orange shadow-sm">
                  {product.category}
                </div>
              </div>

              <div className="px-2">
                <h3 className="text-xl font-bold text-bakery-brown mb-2">{product.name}</h3>
                <p className="text-sm text-bakery-brown/60 mb-6 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-bakery-brown/40 font-bold uppercase block">Starting at</span>
                    <span className="text-2xl font-bold text-bakery-orange">{product.price.split(' ')[0]}</span>
                  </div>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.phone.replace(/\s+/g, '')}?text=Hello%20I%20want%20to%20order%20the%20${product.name}%20cake.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-bakery-orange shadow-sm border border-bakery-orange/10 hover:bg-bakery-orange hover:text-white transition-all transform active:scale-95"
                  >
                    <MessageCircle size={22} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 bg-bakery-brown text-white rounded-[50px] p-8 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-30">
             <img src="/src/assets/images/featured_cakes_collection_1778915017105.png" alt="Decorative" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10 max-w-xl">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Didn't find what you're looking for?</h3>
            <p className="text-white/70 text-lg mb-10">
              We specialize in custom theme cakes. Tell us your vision and we'll bake it for you!
            </p>
            <a
              href="#custom-orders"
              className="inline-flex items-center gap-2 bg-bakery-orange text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:scale-105 transition-transform"
            >
              Order Custom Cake
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
