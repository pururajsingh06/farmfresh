import { motion } from 'framer-motion';
import { Leaf, Award, ShieldAlert, Heart } from 'lucide-react';

export default function About() {
  const points = [
    { icon: Leaf, title: 'Sustainable Ecosystems', desc: 'Promotes soil health, crop rotation, and green logistics.' },
    { icon: Award, title: 'Quality Standards', desc: 'Verifies grade achievements and organic certifications.' },
    { icon: ShieldAlert, title: 'Fraud Mitigation', desc: 'Prevents origin forgery and counterfeit organic labeling.' },
    { icon: Heart, title: 'Farmer First', desc: 'Supports fair prices, direct-to-retail connections, and growers stories.' }
  ];

  return (
    <section id="about" className="py-24 bg-slate-900/40 relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      {/* Blurred green spot */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Panel: Narrative Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
              About EcoNourish
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Cultivating Confidence in Every Bite
            </h3>
            
            <p className="text-slate-300 text-base leading-relaxed text-justify">
              By combining technology with simplicity, EcoNourish builds trust between producers and consumers, reduces food fraud, and highlights the stories of the farmers behind the produce. The platform not only ensures accountability and food safety but also empowers consumers to make ethical, informed choices while supporting local farmers, creating a more sustainable and transparent food ecosystem. Through real-time tracking and QR-based insights, it bridges the gap between the farm and the fork with complete traceability and trust.
            </p>
          </motion.div>

          {/* Right Panel: Value checklist grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {points.map((point) => {
              const Icon = point.icon;
              return (
                <div 
                  key={point.title}
                  className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md flex flex-col space-y-3 hover:border-emerald-500/20 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white tracking-wide">
                    {point.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
