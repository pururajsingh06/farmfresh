import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sprout, MapPin, Calendar, Scale, Award, QrCode, CheckCircle2, 
  Truck, Warehouse, Store, ShoppingBag, Eye, HelpCircle, ArrowDown 
} from 'lucide-react';
import QRCode from 'react-qr-code';
import ConsumerPreview from './ConsumerPreview';

export default function Dashboard() {
  const [formData, setFormData] = useState({
    farmerName: '',
    farmName: '',
    location: '',
    cropName: '',
    harvestDate: new Date().toISOString().split('T')[0],
    quantity: '',
    organic: 'Yes',
    grade: 'A+',
  });

  const [errors, setErrors] = useState({});
  const [generatedBatch, setGeneratedBatch] = useState(null);
  const [scannedBatch, setScannedBatch] = useState(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.farmerName.trim()) newErrors.farmerName = 'Farmer name is required';
    if (!formData.farmName.trim()) newErrors.farmName = 'Farm name is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.cropName.trim()) newErrors.cropName = 'Crop/Produce name is required';
    if (!formData.harvestDate) newErrors.harvestDate = 'Harvest date is required';
    if (!formData.quantity.trim()) newErrors.quantity = 'Quantity is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Generate random batch ID
    const year = new Date(formData.harvestDate).getFullYear() || 2026;
    const num = Math.floor(Math.random() * 900) + 100;
    const batchId = `ECO-${year}-${num}`;

    const newBatch = {
      batchId,
      ...formData,
      timestamp: new Date().toLocaleString()
    };

    setGeneratedBatch(newBatch);
    // Clear scanned batch when generating a new one
    setScannedBatch(null);
  };

  const triggerSimulatedScan = () => {
    if (!generatedBatch) return;
    setIsScanning(true);
    setScannedBatch(null);

    // Scroll to consumer preview section
    setTimeout(() => {
      const element = document.getElementById('consumer-preview-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);

    // End scanning animation after 1.5s
    setTimeout(() => {
      setScannedBatch(generatedBatch);
      setIsScanning(false);
    }, 1500);
  };

  const timelineSteps = [
    { title: 'Harvested', desc: 'Crop collected and quality graded at the farm', icon: Sprout, color: 'text-emerald-400', border: 'border-emerald-500/30' },
    { title: 'Picked Up', desc: 'Collected by Climate Logistics for cold-chain transit', icon: Truck, color: 'text-teal-400', border: 'border-teal-500/30' },
    { title: 'Warehouse', desc: 'Stored at central hubs under temperature controls', icon: Warehouse, color: 'text-sky-400', border: 'border-sky-500/30' },
    { title: 'Retail Store', desc: 'Delivered to organic displays and scanned at shelves', icon: Store, color: 'text-indigo-400', border: 'border-indigo-500/30' },
    { title: 'Available', desc: 'Ready for consumer checkout and QR verification', icon: ShoppingBag, color: 'text-emerald-400', border: 'border-emerald-500/30' }
  ];

  return (
    <div id="dashboard" className="pt-24 pb-24 min-h-screen bg-slate-900/60 relative">
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-3">
            Farmer Portal
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Traceability Dashboard
          </p>
          <p className="mt-3 text-slate-400 text-sm">
            Enter harvest batches to generate tamper-proof QR codes and create traceable timelines.
          </p>
        </div>

        {/* Dashboard Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Panel: Form Input */}
          <div className="lg:col-span-6 glass-panel p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Sprout className="w-5 h-5 text-emerald-400" />
              <span>Record Harvest Batch</span>
            </h3>

            <form onSubmit={handleGenerate} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="farmerName" className="form-label">Farmer Name</label>
                  <input
                    type="text"
                    id="farmerName"
                    name="farmerName"
                    value={formData.farmerName}
                    onChange={handleInputChange}
                    placeholder="e.g., Ravi Sharma"
                    className="form-input"
                  />
                  {errors.farmerName && <p className="text-xs text-red-400 mt-1">{errors.farmerName}</p>}
                </div>

                <div>
                  <label htmlFor="farmName" className="form-label">Farm Name</label>
                  <input
                    type="text"
                    id="farmName"
                    name="farmName"
                    value={formData.farmName}
                    onChange={handleInputChange}
                    placeholder="e.g., Green Valley Farms"
                    className="form-input"
                  />
                  {errors.farmName && <p className="text-xs text-red-400 mt-1">{errors.farmName}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="location" className="form-label">Farm Location</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="e.g., Himachal Pradesh, India"
                  className="form-input"
                />
                {errors.location && <p className="text-xs text-red-400 mt-1">{errors.location}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cropName" className="form-label">Crop / Produce Name</label>
                  <input
                    type="text"
                    id="cropName"
                    name="cropName"
                    value={formData.cropName}
                    onChange={handleInputChange}
                    placeholder="e.g., Organic Vine Tomatoes"
                    className="form-input"
                  />
                  {errors.cropName && <p className="text-xs text-red-400 mt-1">{errors.cropName}</p>}
                </div>

                <div>
                  <label htmlFor="harvestDate" className="form-label">Harvest Date</label>
                  <input
                    type="date"
                    id="harvestDate"
                    name="harvestDate"
                    value={formData.harvestDate}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                  {errors.harvestDate && <p className="text-xs text-red-400 mt-1">{errors.harvestDate}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="quantity" className="form-label">Quantity</label>
                  <input
                    type="text"
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    placeholder="e.g., 500 kg"
                    className="form-input"
                  />
                  {errors.quantity && <p className="text-xs text-red-400 mt-1">{errors.quantity}</p>}
                </div>

                <div>
                  <label htmlFor="organic" className="form-label">Organic Certified</label>
                  <select
                    id="organic"
                    name="organic"
                    value={formData.organic}
                    onChange={handleInputChange}
                    className="form-input appearance-none"
                  >
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="grade" className="form-label">Quality Grade</label>
                  <select
                    id="grade"
                    name="grade"
                    value={formData.grade}
                    onChange={handleInputChange}
                    className="form-input appearance-none"
                  >
                    <option value="A+">A+ Premium</option>
                    <option value="A">A Standard</option>
                    <option value="B">B Grade</option>
                    <option value="C">C Grade</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 flex items-center justify-center space-x-2.5 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold hover:brightness-110 shadow-lg shadow-emerald-500/10 transition-all duration-300"
              >
                <QrCode className="w-5 h-5" />
                <span>Generate QR & Traceability</span>
              </button>
            </form>
          </div>

          {/* Right Panel: Output QR Panel + Timeline */}
          <div className="lg:col-span-6 flex flex-col space-y-8">
            <AnimatePresence mode="wait">
              {!generatedBatch ? (
                /* Empty Placeholder State */
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full flex-grow glass-panel border-dashed border-slate-800 p-10 flex flex-col items-center justify-center text-center min-h-[480px]"
                >
                  <div className="w-16 h-16 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 mb-6">
                    <QrCode className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">QR Code & Journey Viewer</h4>
                  <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                    Complete the harvest form on the left to generate a verifiable QR code and display the product shelf timeline.
                  </p>
                </motion.div>
              ) : (
                /* Interactive Generated Outputs Panel */
                <motion.div
                  key="batch-generated"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-6"
                >
                  {/* Success Card + QR Panel */}
                  <div className="glass-panel p-6 border-emerald-500/20 shadow-emerald-500/5">
                    <div className="flex items-start gap-4 pb-5 border-b border-slate-800">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                        <CheckCircle2 className="w-5 h-5 animate-pulse" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white">Batch Created Successfully</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-slate-500">Batch ID:</span>
                          <span className="text-xs font-bold text-emerald-400 uppercase bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                            {generatedBatch.batchId}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-6 py-6">
                      {/* Generated QR Code Card */}
                      <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xl shadow-black/10 shrink-0 flex items-center justify-center">
                        <QRCode
                          value={JSON.stringify({
                            batchId: generatedBatch.batchId,
                            crop: generatedBatch.cropName,
                            farmer: generatedBatch.farmerName,
                            farm: generatedBatch.farmName,
                            loc: generatedBatch.location
                          })}
                          size={140}
                          level="H"
                        />
                      </div>

                      {/* Brief crop description & Simulated scan button */}
                      <div className="flex-grow space-y-4 text-center sm:text-left">
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Product Info</span>
                          <h5 className="text-lg font-bold text-white">{generatedBatch.cropName}</h5>
                          <p className="text-xs text-slate-400">
                            Harvested by <span className="text-slate-300 font-semibold">{generatedBatch.farmerName}</span> at <span className="text-slate-300 font-semibold">{generatedBatch.farmName}</span>.
                          </p>
                        </div>

                        <button
                          onClick={triggerSimulatedScan}
                          disabled={isScanning}
                          className="w-full sm:w-auto flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm font-semibold hover:border-emerald-500/30 hover:bg-slate-800 text-white transition-all duration-300 group disabled:opacity-75"
                        >
                          <Eye className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                          <span>{isScanning ? 'Scanning...' : 'Simulate Consumer Scan'}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Product Traceability Timeline Card */}
                  <div className="glass-panel p-6">
                    <h4 className="text-sm font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                      <Calendar className="w-4.5 h-4.5 text-emerald-400" />
                      <span>Traceability Journey Timeline</span>
                    </h4>

                    <div className="relative pl-6 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-3.5 before:w-0.5 before:bg-slate-800">
                      {timelineSteps.map((step, idx) => {
                        const Icon = step.icon;
                        return (
                          <div key={step.title} className="relative flex gap-4 group">
                            {/* Dot Badge */}
                            <div className="absolute -left-6 w-8 h-8 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center z-10 group-hover:border-emerald-500/30 transition-colors">
                              <Icon className={`w-4 h-4 ${step.color}`} />
                            </div>
                            
                            <div className="flex-grow p-3.5 rounded-xl bg-slate-950/40 border border-slate-900 hover:border-slate-800 transition-colors">
                              <h5 className="text-sm font-bold text-white mb-1 flex justify-between items-center">
                                <span>{step.title}</span>
                                {idx === 0 && (
                                  <span className="text-[10px] text-slate-500 bg-slate-900 px-2 py-0.5 rounded font-normal border border-slate-800">
                                    {generatedBatch.harvestDate}
                                  </span>
                                )}
                              </h5>
                              <p className="text-xs text-slate-400 leading-relaxed">
                                {step.desc}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* SCANNING MODAL SIMULATOR */}
        <AnimatePresence>
          {isScanning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex flex-col items-center justify-center"
            >
              <div className="relative p-8 bg-slate-900 rounded-3xl border border-slate-800 flex flex-col items-center max-w-sm text-center">
                {/* Scanner View Box */}
                <div className="relative p-6 bg-slate-950 rounded-2xl border border-slate-800 mb-6 w-48 h-48 flex items-center justify-center">
                  <QrCode className="w-36 h-36 text-emerald-400/30" />
                  
                  {/* Glowing Laser Scan Bar */}
                  <motion.div 
                    className="absolute left-0 right-0 h-0.5 bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.8)]"
                    animate={{
                      top: ['15%', '85%', '15%'],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  />
                  {/* Scan overlay guides */}
                  <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-emerald-400" />
                  <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-emerald-400" />
                  <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-emerald-400" />
                  <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-emerald-400" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Simulating Scan...</h4>
                <p className="text-xs text-slate-400">
                  Reading secure batch QR payload and verifying signature...
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================= CONSUMER SCAN PREVIEW SECTION ================= */}
        <div id="consumer-preview-section">
          {scannedBatch && (
            <ConsumerPreview batch={scannedBatch} timelineSteps={timelineSteps} />
          )}
        </div>

      </div>
    </div>
  );
}
