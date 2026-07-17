import { motion } from 'framer-motion';
import { 
  ShieldAlert, EyeOff, HeartCrack, 
  Sprout, Truck, Package, Store, ShoppingBag, ArrowRight
} from 'lucide-react';

export default function ProblemSolution() {
  const problems = [
    {
      icon: ShieldAlert,
      title: 'Food Fraud',
      desc: 'Mislabeling and counterfeit organic declarations deceive consumers and harm authentic local farmers globally.',
      color: 'from-red-500/20 to-orange-500/5',
      borderColor: 'group-hover:border-red-500/30',
      iconColor: 'text-red-400'
    },
    {
      icon: EyeOff,
      title: 'Lack of Transparency',
      desc: 'Complex supply chains obscure harvest locations, storage times, and critical distribution milestones.',
      color: 'from-amber-500/20 to-orange-500/5',
      borderColor: 'group-hover:border-amber-500/30',
      iconColor: 'text-amber-400'
    },
    {
      icon: HeartCrack,
      title: 'Consumer Trust Issues',
      desc: 'Without proof of freshness and organic standards, shoppers lose confidence in their grocery selections.',
      color: 'from-rose-500/20 to-red-500/5',
      borderColor: 'group-hover:border-rose-500/30',
      iconColor: 'text-rose-400'
    }
  ];

  const steps = [
    { icon: Sprout, label: 'Farmer', desc: 'Harvests crop & inputs batch details' },
    { icon: Truck, label: 'Transport', desc: 'Transports from field to depot' },
    { icon: Package, label: 'Warehouse', desc: 'Stores under safe climate controls' },
    { icon: Store, label: 'Retail Store', desc: 'Prepares for shelves and display' },
    { icon: ShoppingBag, label: 'Consumer', desc: 'Scans QR to verify entire journey' }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.15, duration: 0.6, ease: 'easeOut' }
    })
  };

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decorative blurred spots */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= PROBLEMS SECTION ================= */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-3">
            The Market Challenges
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why Traditional Food Chains Fail
          </p>
          <p className="mt-4 text-slate-400 leading-relaxed">
            The modern consumer is disconnected from the soil. The current distribution system lacks transparency, exposing markets to vulnerabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {problems.map((prob, idx) => {
            const Icon = prob.icon;
            return (
              <motion.div
                key={prob.title}
                custom={idx}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                className="group relative rounded-2xl border border-slate-900 bg-gradient-to-br from-slate-900 to-slate-950/80 p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                {/* Background glow hover */}
                <div className={`absolute -inset-px bg-gradient-to-r ${prob.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
                
                <div className={`w-12 h-12 rounded-xl bg-slate-950 flex items-center justify-center border border-slate-800 mb-6 ${prob.iconColor}`}>
                  <Icon className="w-6 h-6 animate-pulse-slow" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{prob.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{prob.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* ================= SOLUTIONS SECTION ================= */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-3">
            The EcoNourish Way
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            End-To-End Traceability Flow
          </p>
          <p className="mt-4 text-slate-400 leading-relaxed">
            Every step is recorded, verified, and mapped instantly. From the farmer planting seeds to the item in your shopping basket.
          </p>
        </div>

        {/* Visual Flow diagram */}
        <div className="relative">
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-emerald-500/20 via-teal-500/40 to-emerald-500/20 -z-10">
            {/* Pulsing indicator */}
            <div className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-pulse" style={{ animationDuration: '2s' }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: idx * 0.15, duration: 0.5 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Step Icon Badge */}
                  <div className="relative mb-5">
                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 opacity-20 blur group-hover:opacity-40 transition-opacity duration-300" />
                    <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 group-hover:text-emerald-300 group-hover:border-emerald-500/40 transition-all duration-300 relative z-10">
                      <Icon className="w-8 h-8" />
                    </div>
                    {/* Index Badge */}
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-slate-950 border border-slate-800 text-[10px] font-bold text-slate-400 flex items-center justify-center shadow z-20">
                      0{idx + 1}
                    </div>
                  </div>

                  {/* Flow description */}
                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                    {step.label}
                  </h3>
                  <p className="text-xs text-slate-400 max-w-[170px] leading-relaxed">
                    {step.desc}
                  </p>

                  {/* Mobile-only Arrow */}
                  {idx < steps.length - 1 && (
                    <div className="lg:hidden mt-6 text-emerald-500/20 sm:hidden">
                      <ArrowRight className="w-5 h-5 rotate-90" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
