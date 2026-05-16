import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

const INSTA_POSTS = [
  'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1557308535-4421df404d74?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1562440499-64c9a111f713?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=400&auto=format&fit=crop',
];

export default function InstagramSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div>
            <span className="text-bakery-orange font-bold uppercase tracking-widest text-sm mb-4 block">Social Feed</span>
            <h2 className="text-3xl md:text-4xl font-bold text-bakery-brown">Follow Our Sweet Journey</h2>
          </div>
          <a
            href="#"
            className="flex items-center gap-2 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white px-6 py-3 rounded-2xl font-bold hover:scale-105 transition-transform shadow-lg"
          >
            <Instagram size={20} />
            @citybakery_behror
          </a>
        </div>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-10 px-4 no-scrollbar">
        {INSTA_POSTS.map((post, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 0.95 }}
            className="min-w-[250px] md:min-w-[300px] h-[300px] rounded-[30px] overflow-hidden relative group shadow-lg"
          >
            <img src={post} alt="Instagram Post" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Instagram size={40} className="text-white" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
