import { motion } from 'framer-motion';
import { MapPin, Sprout, Star } from 'lucide-react';

export default function FarmerStories() {
  const farmers = [
    {
      name: 'Ravi Sharma',
      role: 'Organic Tomato Farmer',
      location: 'Himachal Pradesh, India',
      desc: 'Ravi has been pioneering greenhouse tomato cultivation for over 15 years. He uses natural compost and drip irrigation to harvest rich, nutrient-dense organic tomatoes.',
      img: '/images/ravi_sharma.png',
      badge: 'Organic Pioneer',
    },
    {
      name: 'Priya Patel',
      role: 'Vegetable Grower',
      location: 'Gujarat, India',
      desc: 'Priya runs a cooperative farm specialized in leafy green vegetables. Her focus is soil enrichment through vermicomposting, ensuring every batch is pesticide-free.',
      img: '/images/priya_patel.png',
      badge: 'Sustainable Soil',
    },
    {
      name: 'Aman Singh',
      role: 'Fruit Producer',
      location: 'Punjab, India',
      desc: 'Aman manages multi-crop fruit orchards, delivering apples, peaches, and citrus fruits. He tracks temperatures and harvest intervals to guarantee peak freshness.',
      img: '/images/aman_singh.png',
      badge: 'Freshness Champion',
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: (custom) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: custom * 0.15, duration: 0.5, ease: 'easeOut' },
    }),
  };

  return (
    <section id="stories" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decorative background grid line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-3">
            Farmer Stories
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Meet the Hands Behind Your Produce
          </p>
          <p className="mt-4 text-slate-400 leading-relaxed">
            We believe that every food journey starts with the dedication of our local growers. EcoNourish proudly shares their profiles and stories of sustainable farming.
          </p>
        </div>

        {/* Farmer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {farmers.map((farmer, idx) => (
            <motion.div
              key={farmer.name}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="group relative flex flex-col justify-between rounded-3xl border border-slate-900 bg-slate-900/40 p-6 hover:border-emerald-500/20 hover:bg-slate-900/60 transition-all duration-300 shadow-xl"
            >
              <div>
                {/* Farmer Image Wrapper */}
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                  <img
                    src={farmer.img}
                    alt={farmer.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Badge */}
                  <div className="absolute top-3 left-3 bg-emerald-500 text-slate-950 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                    {farmer.badge}
                  </div>
                </div>

                {/* Farmer Details */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-emerald-400 transition-colors">
                      {farmer.name}
                    </h3>
                    <div className="flex items-center text-amber-400 gap-0.5">
                      <Star className="w-4 h-4 fill-amber-400" />
                      <span className="text-xs font-bold text-slate-300">4.9</span>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-emerald-400/90 flex items-center gap-1">
                    <Sprout className="w-4 h-4" />
                    <span>{farmer.role}</span>
                  </div>
                  <div className="text-xs text-slate-500 flex items-center gap-1 pb-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{farmer.location}</span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed pt-2 border-t border-slate-900">
                    {farmer.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
