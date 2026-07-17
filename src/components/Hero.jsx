import { motion } from 'framer-motion';
import { ArrowRight, QrCode, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';

export default function Hero({ setCurrentView }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const handleDemoClick = () => {
    // Scroll to the bottom or trigger a demo batch scan preview
    const previewElement = document.getElementById('demo-preview');
    if (previewElement) {
      previewElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      // If preview is in dashboard, let's open dashboard
      setCurrentView('dashboard');
    }
  };

  return (
    <div id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Radial Glow & Grid Pattern */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none z-0" />
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0" />
      
      {/* Dynamic blurred orbs for eco theme */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse-ring" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse-ring" style={{ animationDelay: '1.5s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <motion.div 
            className="lg:col-span-7 text-center lg:text-left space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Tagline */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>100% Verified Traceability</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
            >
              Know Your Food's <br />
              <span className="text-gradient-green">Journey</span> From Farm To Shelf
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              variants={itemVariants}
              className="text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Empowering consumers to track harvest origins, transport steps, and quality milestones instantly. scan a QR code to discover the real story behind your produce.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <button
                onClick={() => setCurrentView('dashboard')}
                className="w-full sm:w-auto flex items-center justify-center space-x-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold hover:brightness-110 shadow-lg shadow-emerald-500/20 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <QrCode className="w-5 h-5" />
                <span>Generate QR Code</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleDemoClick}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white transition-all duration-300"
              >
                <span>View Live Demo</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Graphical Column */}
          <motion.div 
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 60, damping: 15, delay: 0.3 }}
          >
            <div className="relative w-full max-w-[420px] aspect-square rounded-3xl p-6 glass-panel border-slate-800/60 shadow-2xl flex flex-col justify-between overflow-hidden group">
              {/* Graphic background lines */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />
              
              {/* Simulator Header */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 relative z-10">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400 tracking-wider uppercase">
                  Trace Simulator
                </div>
              </div>

              {/* Graphic Body */}
              <div className="my-auto py-6 flex flex-col items-center justify-center relative z-10">
                <div className="relative p-5 bg-slate-950 rounded-2xl border border-slate-800/80 shadow-inner group-hover:border-emerald-500/30 transition-all duration-300">
                  <QrCode className="w-32 h-32 text-emerald-400 animate-pulse-slow" />
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-emerald-400/60 animate-bounce shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                </div>
                <p className="mt-4 text-xs font-semibold text-slate-400 text-center tracking-wider">
                  SCAN CODE TO TRACE BATCH: <span className="text-emerald-400">ECO-2026-001</span>
                </p>
              </div>

              {/* Graphic Journey Bottom Cards */}
              <div className="grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-4 relative z-10">
                <div className="flex flex-col items-center p-2 rounded-xl bg-slate-950/50 border border-slate-900">
                  <ShoppingBag className="w-4 h-4 text-emerald-400 mb-1" />
                  <span className="text-[9px] text-slate-400 font-semibold uppercase">Organic</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-xl bg-slate-950/50 border border-slate-900">
                  <Truck className="w-4 h-4 text-teal-400 mb-1" />
                  <span className="text-[9px] text-slate-400 font-semibold uppercase">Tracked</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-xl bg-slate-950/50 border border-slate-900">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 mb-1" />
                  <span className="text-[9px] text-slate-400 font-semibold uppercase">Verified</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
