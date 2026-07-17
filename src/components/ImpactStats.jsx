import { motion } from 'framer-motion';
import { Eye, ShieldX, Users, Boxes } from 'lucide-react';

export default function ImpactStats() {
  const stats = [
    {
      icon: Eye,
      val: '100%',
      label: 'Transparency',
      desc: 'Immutable timeline tracking from harvest fields to grocery shelves.',
      color: 'text-emerald-400',
    },
    {
      icon: ShieldX,
      val: '50%',
      label: 'Fraud Reduction',
      desc: 'Mitigates counterfeit organic claims and false product origins.',
      color: 'text-teal-400',
    },
    {
      icon: Users,
      val: '1,000+',
      label: 'Farmers Supported',
      desc: 'Connecting local growers with customers who value transparency.',
      color: 'text-amber-400',
    },
    {
      icon: Boxes,
      val: '5,000+',
      label: 'Batches Tracked',
      desc: 'Secure batches verified across the transportation network.',
      color: 'text-emerald-400',
    },
  ];

  return (
    <section className="py-20 bg-slate-900/20 relative overflow-hidden">
      {/* Decorative linear glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      
      {/* Blurred radial eco background */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group p-6 rounded-2xl bg-slate-950/40 border border-slate-800/60 text-center hover:border-emerald-500/20 transition-all duration-300"
              >
                {/* Icon Circle */}
                <div className="mx-auto w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-all duration-300 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                
                {/* Metric value */}
                <span className={`block text-3xl md:text-4xl font-black tracking-tight mb-2 ${stat.color} group-hover:scale-105 transition-transform duration-300`}>
                  {stat.val}
                </span>

                {/* Metric Label */}
                <span className="block text-sm font-bold text-white mb-2 uppercase tracking-wider">
                  {stat.label}
                </span>

                {/* Metric Description */}
                <p className="text-xs text-slate-400 leading-relaxed max-w-[200px] mx-auto">
                  {stat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
