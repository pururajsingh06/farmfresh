import { motion } from 'framer-motion';
import { 
  ShieldCheck, Sprout, MapPin, Calendar, Scale, Award, Heart, Check, QrCode
} from 'lucide-react';

export default function ConsumerPreview({ batch, timelineSteps }) {
  if (!batch) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 80 }}
      className="mt-16 border-t border-slate-800 pt-16"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-bold shadow-md shadow-emerald-500/5 mb-4">
            <ShieldCheck className="w-5 h-5 fill-emerald-400/20" />
            <span>✅ Verified Source Badge</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Consumer Trace Verification
          </h3>
          <p className="mt-2 text-slate-400 text-sm">
            Mock Scanner successfully verified the cryptographic signature of batch origin.
          </p>
        </div>

        {/* Certificate Mockup Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Certificate Overview */}
          <div className="md:col-span-7 glass-panel p-6 sm:p-8 flex flex-col justify-between border-emerald-500/15 relative overflow-hidden">
            {/* Top decorative watermark */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-6">
              {/* Receipt Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Traceability ID</span>
                  <span className="block text-base font-extrabold text-white tracking-wide uppercase">
                    {batch.batchId}
                  </span>
                </div>
                <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center text-emerald-400">
                  <QrCode className="w-6 h-6" />
                </div>
              </div>

              {/* Crop specs */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <div className="space-y-1">
                  <span className="text-xs text-slate-500 font-semibold block">Produce Crop</span>
                  <span className="text-sm font-bold text-white flex items-center gap-1.5">
                    <Sprout className="w-4 h-4 text-emerald-400" />
                    {batch.cropName}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-slate-500 font-semibold block">Harvest Date</span>
                  <span className="text-sm font-bold text-white flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-emerald-400" />
                    {batch.harvestDate}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-slate-500 font-semibold block">Quantity Checked</span>
                  <span className="text-sm font-bold text-white flex items-center gap-1.5">
                    <Scale className="w-4 h-4 text-emerald-400" />
                    {batch.quantity}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-slate-500 font-semibold block">Quality Grade</span>
                  <span className="text-sm font-bold text-emerald-400 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-emerald-400" />
                    {batch.grade}
                  </span>
                </div>

                <div className="space-y-1 col-span-2 pt-2 border-t border-slate-900">
                  <span className="text-xs text-slate-500 font-semibold block">Organic Standards Compliance</span>
                  <span className="text-sm font-bold text-white flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${batch.organic === 'Yes' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    <span>{batch.organic === 'Yes' ? 'Certified Organic' : 'Not Certified Organic'}</span>
                  </span>
                </div>
              </div>

              {/* Farmer & Origin Detail Card */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-3">
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">
                  Producer Profile
                </span>
                <div className="space-y-1.5 text-xs text-slate-300">
                  <p>
                    <span className="text-slate-500 font-semibold">Farmer:</span> {batch.farmerName}
                  </p>
                  <p>
                    <span className="text-slate-500 font-semibold">Farm:</span> {batch.farmName}
                  </p>
                  <p className="flex items-center gap-1">
                    <span className="text-slate-500 font-semibold">Location:</span> 
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {batch.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Verification Signature */}
            <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Secure Proof: SHA-256 Verified</span>
              </span>
              <span>Checked: {batch.timestamp}</span>
            </div>
          </div>

          {/* Column 2: Journey Checklist Timeline */}
          <div className="md:col-span-5 glass-panel p-6 sm:p-8 border-emerald-500/10 flex flex-col justify-between">
            <div className="space-y-6">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 pb-2 border-b border-slate-800">
                <span>Journey Timeline Audit</span>
              </h4>

              <div className="relative pl-6 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-3.5 before:w-0.5 before:bg-slate-800">
                {timelineSteps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.title} className="relative flex gap-3 group">
                      {/* Checkmark icon instead of standard dot */}
                      <div className="absolute -left-6 w-8 h-8 rounded-full bg-slate-950 border border-emerald-500/30 flex items-center justify-center z-10 text-emerald-400">
                        <Check className="w-4 h-4" />
                      </div>
                      
                      <div className="flex-grow">
                        <h5 className="text-xs font-bold text-white flex justify-between items-center">
                          <span>{step.title}</span>
                          {idx === 0 && (
                            <span className="text-[9px] text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded font-normal border border-slate-800">
                              {batch.harvestDate}
                            </span>
                          )}
                        </h5>
                        <p className="text-[11px] text-slate-400 leading-normal mt-0.5">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom rating card */}
            <div className="mt-8 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-center">
              <span className="text-[10px] text-emerald-400 font-bold block mb-1">
                CONSUMER ACTION
              </span>
              <p className="text-[11px] text-slate-400">
                This item is safe for purchase. Support our farmers by rating this batch!
              </p>
            </div>
          </div>

        </div>

      </div>
    </motion.div>
  );
}
