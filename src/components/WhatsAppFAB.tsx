import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO } from '../constants';

export default function WhatsAppFAB() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phone.replace(/\s+/g, '')}?text=Hello%20City%20Bakery%20👋%0AI%20want%20to%20order%20a%20cake.`;

  return (
    <div className="fixed bottom-24 md:bottom-8 right-6 z-40 flex flex-col items-end gap-3">
      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2 }}
        className="bg-white px-4 py-2 rounded-2xl shadow-xl border border-bakery-orange/10 mb-[-8px] relative mr-2"
      >
        <span className="text-sm font-bold text-bakery-brown whitespace-nowrap">Order Your Cake Now</span>
        <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-t border-r border-bakery-orange/10 rotate-45" />
      </motion.div>

      {/* Pulsing FAB */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-green-500 rounded-full opacity-20 group-hover:scale-150 transition-transform"
        />
        <div className="relative bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all">
          <MessageCircle size={32} />
        </div>
      </a>
    </div>
  );
}
