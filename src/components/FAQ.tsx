import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../constants';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-bakery-orange font-bold uppercase tracking-widest text-sm mb-4 block">Help Center</span>
          <h2 className="text-4xl md:text-5xl font-bold text-bakery-brown mb-6">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-6 md:p-8 rounded-[30px] bg-bakery-cream border border-bakery-brown/5 flex items-start justify-between gap-4 transition-all hover:bg-white hover:shadow-premium"
              >
                <div className="flex gap-4">
                  <div className="mt-1 w-6 h-6 rounded-full bg-bakery-orange/10 flex items-center justify-center text-bakery-orange flex-shrink-0">
                    <HelpCircle size={14} />
                  </div>
                  <span className="text-lg md:text-xl font-bold text-bakery-brown leading-tight">
                    {faq.question}
                  </span>
                </div>
                <ChevronDown
                  size={24}
                  className={`text-bakery-brown/30 transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180 text-bakery-orange' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 text-bakery-brown/60 text-lg leading-relaxed border-x border-b border-bakery-brown/5 rounded-b-[30px] -mt-10 pt-14 bg-white/50">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
