import { motion } from 'framer-motion';
import { QrCode, Eye, CalendarRange, ShieldCheck, HeartHandshake, Sprout } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: QrCode,
      title: 'QR-Based Tracking',
      desc: 'Each produce batch receives a unique QR code generated directly by the farmer at harvest. Consumers scan to trace its path immediately.',
    },
    {
      icon: Eye,
      title: 'Farm Transparency',
      desc: 'Verify exact farm location details, harvesting dates, and certificate status directly from the primary producer.',
    },
    {
      icon: CalendarRange,
      title: 'Journey Timeline',
      desc: 'Visualize the crop distribution steps: from harvest, transport dispatch, warehouse reception, store shelves, to consumer purchase.',
    },
    {
      icon: ShieldCheck,
      title: 'Food Safety',
      desc: 'Ensures strict traceability protocols, allowing retailers to audit and verify logistics safety and storage compliance at every node.',
    },
    {
      icon: HeartHandshake,
      title: 'Consumer Trust',
      desc: 'Builds customer loyalty by providing verifiable proof of organic standards and harvest freshness, rather than simple stickers.',
    },
    {
      icon: Sprout,
      title: 'Support Local Farmers',
      desc: 'Highlighting individual farmer stories connects consumers directly to small-scale growers, encouraging sustainable farm ecosystems.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="features" className="py-24 bg-slate-900/40 relative">
      {/* Subtle details */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-3">
            Core Features
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Designed for Modern Traceability
          </p>
          <p className="mt-4 text-slate-400 leading-relaxed">
            EcoNourish combines cutting-edge accountability with intuitive interfaces to guarantee quality, safety, and confidence in every food choice.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                variants={itemVariants}
                className="group relative rounded-2xl border border-slate-800/80 bg-slate-950/40 hover:bg-slate-950/80 p-8 hover:border-emerald-500/20 transition-all duration-300 hover:shadow-xl hover:shadow-black/10 overflow-hidden"
              >
                {/* Background visual spotlight */}
                <div className="absolute -top-10 -left-10 w-28 h-28 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all duration-300" />
                
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 group-hover:text-emerald-300 group-hover:border-emerald-500/30 transition-all duration-300 mb-6">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Title & Desc */}
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide group-hover:text-emerald-400 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
