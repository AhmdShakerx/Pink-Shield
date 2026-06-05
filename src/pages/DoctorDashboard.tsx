import { useState, useEffect } from 'react';
import { 
  Users, AlertTriangle, ShieldCheck, Activity, 
  Search, Download, Filter, HeartPulse, UserCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getPatients, type Patient } from '../lib/storage';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

export function DoctorDashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('All Levels');

  useEffect(() => {
    setPatients(getPatients());
  }, []);

  const critical = patients.filter(p => p.riskLevel === 'High');
  const moderate = patients.filter(p => p.riskLevel === 'Moderate');
  const safe = patients.filter(p => p.riskLevel === 'Safe');

  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.includes(searchTerm) || p.phone.includes(searchTerm);
    if (riskFilter === 'All Levels') return matchesSearch;
    if (riskFilter === 'High' && p.riskLevel !== 'High') return false;
    if (riskFilter === 'Moderate' && p.riskLevel !== 'Moderate') return false;
    if (riskFilter === 'Low' && p.riskLevel !== 'Safe') return false;
    return matchesSearch;
  });

  // Dummy chart data
  const data = [
    { name: 'يناير', count: 4 },
    { name: 'فبراير', count: 7 },
    { name: 'مارس', count: 5 },
    { name: 'أبريل', count: patients.length || 10 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 350, damping: 25 }
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7f6] font-sans pb-12" dir="rtl">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12"
      >
        
        <motion.div variants={itemVariants} className="flex flex-col items-end mb-10 text-left" dir="ltr">
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">Overview Analytics</h2>
          <p className="text-gray-500 mt-2 font-medium tracking-wide">Real-time clinical data & AI performance</p>
        </motion.div>

        {/* 4 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10" dir="ltr">
          <motion.div variants={itemVariants} whileHover={{ y: -8, scale: 1.02 }} className="group relative bg-white rounded-[2rem] p-6 border-l-[6px] border-emerald-400 shadow-sm hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-300 flex items-center justify-between overflow-hidden">
            <div className="absolute -inset-4 bg-gradient-to-br from-emerald-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <div className="relative">
              <h3 className="text-[11px] font-black text-gray-400 mb-2 tracking-wider">LOW RISK (GREEN)</h3>
              <p className="text-5xl font-light text-gray-800 tracking-tighter">{safe.length}</p>
            </div>
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 group-hover:rotate-6 transition-transform duration-300 shadow-inner">
              <ShieldCheck size={28} />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} whileHover={{ y: -8, scale: 1.02 }} className="group relative bg-white rounded-[2rem] p-6 border-l-[6px] border-amber-400 shadow-sm hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-300 flex items-center justify-between overflow-hidden">
            <div className="absolute -inset-4 bg-gradient-to-br from-amber-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <div className="relative">
              <h3 className="text-[11px] font-black text-gray-400 mb-2 tracking-wider">MODERATE (YELLOW)</h3>
              <p className="text-5xl font-light text-gray-800 tracking-tighter">{moderate.length}</p>
            </div>
            <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 group-hover:rotate-6 transition-transform duration-300 shadow-inner">
              <Activity size={28} />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} whileHover={{ y: -8, scale: 1.02 }} className="group relative bg-gradient-to-br from-white to-rose-50/30 rounded-[2rem] p-6 border-l-[6px] border-rose-500 shadow-sm hover:shadow-2xl hover:shadow-rose-500/20 transition-all duration-300 flex items-center justify-between overflow-hidden">
            <div className="absolute inset-0 bg-rose-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-rose-400/20 blur-2xl rounded-full group-hover:bg-rose-400/30 transition-colors" />
            <div className="relative">
              <h3 className="text-[11px] font-black text-rose-500 mb-2 tracking-wider">CRITICAL (RED)</h3>
              <p className="text-5xl font-bold text-rose-600 tracking-tighter">{critical.length}</p>
            </div>
            <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center text-rose-600 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300 shadow-inner">
              <AlertTriangle size={28} />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} whileHover={{ y: -8, scale: 1.02 }} className="group relative bg-white rounded-[2rem] p-6 border-l-[6px] border-gray-300 shadow-sm hover:shadow-2xl hover:shadow-gray-400/20 transition-all duration-300 flex items-center justify-between overflow-hidden">
            <div className="absolute -inset-4 bg-gradient-to-br from-gray-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <div className="relative">
              <h3 className="text-[11px] font-black text-gray-400 mb-2 tracking-wider">TOTAL CASES</h3>
              <p className="text-5xl font-light text-gray-800 tracking-tighter">{patients.length}</p>
            </div>
            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-600 group-hover:-rotate-6 transition-transform duration-300 shadow-inner">
              <Users size={28} />
            </div>
          </motion.div>
        </div>

        {/* Middle Section: AI Insights & Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-10" dir="ltr">
          {/* AI Insights */}
          <motion.div variants={itemVariants} className="lg:col-span-2 group relative bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col justify-center overflow-hidden">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-100/50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 group-hover:opacity-100 animate-pulse transition-opacity duration-700" />
            <h3 className="text-xl font-extrabold text-center text-gray-800 mb-2 relative">AI Insights</h3>
            <p className="text-xs font-bold tracking-widest uppercase text-center text-gray-400 mb-8 relative">AI Agreement Rate</p>
            
            <div className="flex items-center gap-4 mb-4 relative z-10">
               <span className="text-sm font-bold text-gray-600">0%</span>
               <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden shadow-inner relative">
                 <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "93%" }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full"
                 >
                   <span className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_1.5s_infinite] -translate-x-[150%] skew-x-[-30deg]" />
                 </motion.div>
               </div>
               <motion.span 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ delay: 1.8 }}
                 className="text-sm font-bold text-primary-600"
               >
                 93%
               </motion.span>
               <span className="text-sm font-bold text-gray-600">100%</span>
            </div>

            <h4 className="text-sm font-bold text-gray-600 text-center mt-12 mb-4 relative">Top Symptoms Reported</h4>
            <div className="text-center text-gray-400 text-sm font-medium relative animate-pulse">Processing recent data...</div>
          </motion.div>

          {/* Timeline Chart */}
          <motion.div variants={itemVariants} className="lg:col-span-3 bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 relative min-h-[300px]">
            <h3 className="text-xl font-extrabold text-gray-800 absolute right-8 top-8 z-10">Assessments Timeline</h3>
            <div className="h-full mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 13, fontWeight: 600}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 13, fontWeight: 600}} dx={-10} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}} 
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 'bold'}} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="count" 
                    stroke="#ec4899" 
                    strokeWidth={5} 
                    dot={{r: 6, fill: '#fff', strokeWidth: 3, stroke: '#ec4899'}} 
                    activeDot={{r: 8, strokeWidth: 0, fill: '#ec4899', style: {filter: 'drop-shadow(0px 4px 6px rgba(236,72,153,0.5))'}}} 
                    animationDuration={2000}
                    animationEasing="ease-out"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Table Section */}
        <motion.div variants={itemVariants} className="bg-white rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 overflow-hidden" dir="ltr">
          <div className="p-8 border-b border-gray-100 flex items-end justify-between flex-wrap gap-6 bg-gray-50/50">
            
            <div className="flex gap-4">
              <motion.div whileHover={{ scale: 1.05 }} className="px-6 py-3 bg-gray-900 text-white font-bold rounded-2xl flex items-center justify-center min-w-[120px] shadow-lg shadow-gray-900/20">
                Users ({filteredPatients.length})
              </motion.div>
              <motion.button whileHover={{ scale: 1.05, backgroundColor: "#f9fafb" }} whileTap={{ scale: 0.95 }} className="px-5 py-3 border-2 border-gray-200 text-gray-600 font-bold rounded-2xl flex items-center gap-2 transition-colors">
                CSV <Download size={18} />
              </motion.button>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-7 py-3 bg-gradient-to-l from-primary-600 to-primary-500 text-white font-bold rounded-2xl flex items-center gap-3 shadow-lg shadow-primary-500/30 overflow-hidden relative group">
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] skew-x-[-30deg] group-hover:animate-[shimmer_1.5s_infinite]" />
                <span className="relative flex items-center gap-2">Filter <Filter size={18} /></span>
              </motion.button>
            </div>

            <div className="flex gap-4 flex-wrap">
              <div className="flex flex-col group">
                <label className="text-[11px] font-black uppercase text-gray-400 mb-1.5 ml-2 group-focus-within:text-primary-500 transition-colors">Risk Level</label>
                <select 
                  className="bg-white border-2 border-gray-100 text-gray-700 px-5 py-3 cursor-pointer rounded-2xl outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-400 w-[200px] font-bold shadow-sm transition-all hover:border-gray-200"
                  value={riskFilter}
                  onChange={(e) => setRiskFilter(e.target.value)}
                >
                  <option value="All Levels">All Levels</option>
                  <option value="High">Critic (High)</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Low">Low Risk</option>
                </select>
              </div>

              <div className="flex flex-col group">
                <label className="text-[11px] font-black uppercase text-gray-400 mb-1.5 ml-2 group-focus-within:text-primary-500 transition-colors">Search Patient</label>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Name or Phone..." 
                    className="bg-white border-2 border-gray-100 text-gray-700 px-5 py-3 pr-11 rounded-2xl outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-400 w-[280px] font-bold shadow-sm transition-all hover:border-gray-200"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                </div>
              </div>
            </div>

          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-100 bg-white">
                  <th className="py-5 px-6 text-[11px] font-black text-gray-400 uppercase tracking-widest text-center">Date</th>
                  <th className="py-5 px-6 text-[11px] font-black text-gray-400 uppercase tracking-widest text-center">AI Model</th>
                  <th className="py-5 px-6 text-[11px] font-black text-gray-400 uppercase tracking-widest text-center">Risk</th>
                  <th className="py-5 px-6 text-[11px] font-black text-gray-400 uppercase tracking-widest text-center">Score</th>
                  <th className="py-5 px-6 text-[11px] font-black text-gray-400 uppercase tracking-widest text-center">Phone</th>
                  <th className="py-5 px-6 text-[11px] font-black text-gray-400 uppercase tracking-widest text-center">Gov</th>
                  <th className="py-5 px-6 text-[11px] font-black text-gray-400 uppercase tracking-widest text-center">Age</th>
                  <th className="py-5 px-6 text-[11px] font-black text-gray-400 uppercase tracking-widest text-center">Patient</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredPatients.length === 0 ? (
                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <td colSpan={8} className="py-12 text-center text-gray-400 font-medium text-lg">No patients found.</td>
                    </motion.tr>
                  ) : (
                    filteredPatients.map((patient, idx) => (
                      <motion.tr 
                        key={patient.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                        transition={{ delay: idx * 0.05 + 0.5, type: "spring", stiffness: 200, damping: 20 }}
                        whileHover={{ backgroundColor: "rgba(249, 250, 251, 1)", transition: { duration: 0.1 } }}
                        className="border-b border-gray-50 group cursor-pointer"
                      >
                        <td className="py-5 px-6 text-sm text-gray-500 text-center font-bold">{new Date(patient.date).toLocaleDateString('en-US')}</td>
                        <td className="py-5 px-6 text-sm text-center">
                          <span className="bg-primary-50 text-primary-600 px-4 py-1.5 rounded-xl text-[11px] font-black border border-primary-100 shadow-sm uppercase tracking-wider">Gemini Pro</span>
                        </td>
                        <td className="py-5 px-6 text-sm text-center">
                          {patient.riskLevel === 'High' && <span className="text-rose-600 font-black bg-rose-50 px-4 py-1.5 rounded-xl text-[11px] flex items-center justify-center gap-1.5 w-max mx-auto border border-rose-100 shadow-sm uppercase tracking-wider group-hover:scale-105 transition-transform"><AlertTriangle size={14} className="animate-pulse" /> CRITICAL</span>}
                          {patient.riskLevel === 'Moderate' && <span className="text-amber-600 font-black bg-amber-50 px-4 py-1.5 rounded-xl text-[11px] flex items-center justify-center gap-1.5 w-max mx-auto border border-amber-100 shadow-sm uppercase tracking-wider group-hover:scale-105 transition-transform"><Activity size={14} /> MODERATE</span>}
                          {patient.riskLevel === 'Safe' && <span className="text-emerald-600 font-black bg-emerald-50 px-4 py-1.5 rounded-xl text-[11px] flex items-center justify-center gap-1.5 w-max mx-auto border border-emerald-100 shadow-sm uppercase tracking-wider group-hover:scale-105 transition-transform"><ShieldCheck size={14} /> LOW</span>}
                        </td>
                        <td className="py-5 px-6 text-sm text-gray-900 text-center font-black text-lg">
                           {patient.riskLevel === 'High' ? '85+' : patient.riskLevel === 'Moderate' ? '45-84' : '<45'}
                        </td>
                        <td className="py-5 px-6 text-sm text-gray-500 text-center font-mono font-medium">{patient.phone}</td>
                        <td className="py-5 px-6 text-sm text-gray-500 text-center font-bold">Cairo</td>
                        <td className="py-5 px-6 text-sm text-gray-900 text-center font-black text-lg">{patient.age}</td>
                        <td className="py-5 px-6 text-sm font-bold text-gray-900 text-right flex items-center justify-end gap-4" dir="rtl">
                          <span className="text-base group-hover:text-primary-600 transition-colors">{patient.name}</span>
                          <div className={`w-10 h-10 shadow-md rounded-2xl flex items-center justify-center text-white text-sm font-black transition-transform group-hover:rotate-12 ${
                            patient.riskLevel === 'High' ? 'bg-gradient-to-br from-rose-400 to-rose-600' : 
                            patient.riskLevel === 'Moderate' ? 'bg-gradient-to-br from-amber-400 to-amber-600' : 
                            'bg-gradient-to-br from-emerald-400 to-emerald-600'
                          }`}>
                            {patient.name.charAt(0)}
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}

