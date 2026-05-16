import { motion } from 'motion/react';
import { Star, MessageSquareQuote } from 'lucide-react';
import { REVIEWS } from '../constants';

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 px-6 bg-bakery-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="text-center md:text-left">
            <span className="text-bakery-orange font-bold uppercase tracking-widest text-sm mb-4 block">Happy Customers</span>
            <h2 className="text-4xl md:text-5xl font-bold text-bakery-brown">What Our Clients Say</h2>
          </div>
          <div className="bg-white px-8 py-4 rounded-3xl shadow-premium flex items-center gap-4">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-bakery-orange/20 flex items-center justify-center">
                   <Smile size={20} className="text-bakery-orange" />
                </div>
              ))}
            </div>
            <div>
              <p className="text-lg font-bold text-bakery-brown">4.8 Average</p>
              <p className="text-xs text-bakery-brown/40 font-bold uppercase">Based on 450+ Reviews</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="flex flex-nowrap md:grid md:grid-cols-3 gap-8 overflow-x-auto pb-8 md:pb-0 no-scrollbar snap-x">
            {REVIEWS.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="min-w-[300px] bg-white p-8 rounded-[40px] shadow-premium border border-bakery-brown/5 snap-center relative"
              >
                <div className="absolute top-8 right-8 text-bakery-orange/10">
                   <MessageSquareQuote size={48} />
                </div>
                
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < review.rating ? "#FF8400" : "none"}
                      className={i < review.rating ? "text-bakery-orange" : "text-bakery-brown/20"}
                    />
                  ))}
                </div>
                
                <p className="text-bakery-brown/80 mb-8 italic leading-relaxed">
                  "{review.comment}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-bakery-orange rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-bakery-brown">{review.name}</h4>
                    <p className="text-xs text-bakery-brown/40 font-bold uppercase">{review.date}</p>
                  </div>
                  <div className="ml-auto">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" 
                      alt="Google" 
                      className="w-5 h-5 grayscale opacity-30" 
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Internal Smile component for fallback
function Smile({ size, className }: { size: number, className: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  );
}
