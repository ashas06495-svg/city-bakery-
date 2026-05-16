import { Home, Cake, Image as ImageIcon, MessageSquare, Phone } from 'lucide-react';
import { cn } from '../lib/utils';

const NAV_ITEMS = [
  { icon: Home, label: 'Home', href: '#home' },
  { icon: Cake, label: 'Cakes', href: '#cakes' },
  { icon: ImageIcon, label: 'Gallery', href: '#gallery' },
  { icon: MessageSquare, label: 'Reviews', href: '#reviews' },
  { icon: Phone, label: 'Contact', href: '#contact' },
];

export default function BottomNav() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-bakery-brown/10 z-50 px-4 py-2 pb-safe">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex flex-col items-center gap-1 p-2 transition-colors active:scale-90"
          >
            <item.icon size={22} className="text-bakery-brown/70 transition-colors" />
            <span className="text-[10px] font-medium text-bakery-brown/70">{item.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
