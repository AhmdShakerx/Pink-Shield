import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, User, UserCheck, HeartPulse, Activity, ShieldCheck, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export function DoctorLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (email && password) {
      navigate('/doctor/dashboard');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 300, damping: 24 }
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7f6] flex items-center justify-center p-4 sm:p-8 relative overflow-hidden font-sans">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
           animate={{ 
            rotate: [0, 360], 
            scale: [1, 1.1, 1],
           }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] bg-gradient-to-br from-primary-200/40 to-primary-100/10 rounded-full blur-3xl"
        />
        <motion.div 
           animate={{ 
            rotate: [360, 0], 
            scale: [1, 1.2, 1],
           }}
           transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
           className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] bg-gradient-to-tr from-secondary-200/40 to-secondary-100/10 rounded-full blur-3xl opacity-70"
        />
      </div>

      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden relative z-10 min-h-[650px] border border-gray-100/50">
        
        {/* Form Container */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          <Link to="/" className="inline-flex items-center gap-3 text-sm font-bold text-gray-500 hover:text-primary-600 transition-colors mb-12 w-fit bg-gray-50 hover:bg-primary-50 px-4 py-2 rounded-xl group border border-gray-100">
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            العودة للرئيسية
          </Link>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="w-full max-w-md mx-auto"
          >
            <motion.div variants={itemVariants} className="mb-10 text-center">
               <div className="inline-flex items-center justify-center p-4 bg-gradient-to-tr from-secondary-50 to-white rounded-3xl mb-6 shadow-sm border border-secondary-100 relative group">
                  <div className="absolute inset-0 bg-secondary-200/50 rounded-3xl blur-xl scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <UserCheck size={40} className="text-secondary-600 relative z-10" />
               </div>
               <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-3">بوابة الأطباء</h2>
               <p className="text-gray-500 font-medium text-lg leading-relaxed">مرحباً بك مجدداً، سجل دخولك لمتابعة مرضاك وتحليل النتائج.</p>
            </motion.div>

            <motion.form variants={itemVariants} onSubmit={handleLogin} className="space-y-6">
              <div className="group/input">
                <label className="block text-[11px] font-black uppercase tracking-widest text-gray-400 mb-2 group-focus-within/input:text-secondary-500 transition-colors pl-2">البريد الإلكتروني أو الرقم الطبي</label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-gray-400 group-focus-within/input:text-secondary-500 transition-colors">
                    <User size={20} />
                  </div>
                  <input 
                    type="text" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pr-12 pl-4 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:bg-white focus:border-secondary-400 focus:ring-4 focus:ring-secondary-500/10 outline-none transition-all text-gray-800 font-bold shadow-sm"
                    placeholder="doctor@pinkshield.com"
                    dir="ltr"
                    required
                  />
                </div>
              </div>

              <div className="group/input">
                <label className="block text-[11px] font-black uppercase tracking-widest text-gray-400 mb-2 group-focus-within/input:text-secondary-500 transition-colors pl-2">كلمة المرور</label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-gray-400 group-focus-within/input:text-secondary-500 transition-colors">
                    <Lock size={20} />
                  </div>
                  <input 
                    type="password" 
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full pr-12 pl-4 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:bg-white focus:border-secondary-400 focus:ring-4 focus:ring-secondary-500/10 outline-none transition-all text-gray-800 font-bold shadow-sm"
                    placeholder="••••••••"
                    dir="ltr"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mt-2 px-1">
                 <label className="flex items-center gap-2 cursor-pointer group">
                   <input type="checkbox" className="w-4 h-4 rounded text-secondary-600 focus:ring-secondary-500 border-gray-300" />
                   <span className="text-sm font-bold text-gray-500 group-hover:text-gray-800 transition-colors">تذكرني</span>
                 </label>
                 <a href="#" className="text-sm font-bold text-secondary-600 hover:text-secondary-700 transition-colors hover:underline">نسيت كلمة المرور؟</a>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                className="w-full relative overflow-hidden group/btn bg-gradient-to-l from-secondary-600 to-secondary-500 text-white py-4 rounded-2xl font-bold shadow-[0_8px_20px_rgba(59,130,246,0.3)] hover:shadow-[0_15px_35px_rgba(59,130,246,0.5)] transition-all mt-8 border border-secondary-400/50"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[150%] skew-x-[-30deg] group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                <span className="relative flex items-center justify-center gap-2 text-lg">
                   تسجيل الدخول للنظام
                </span>
              </motion.button>
            </motion.form>
          </motion.div>
        </div>

        {/* Hero Image / Brand Side */}
        <div className="hidden md:flex w-1/2 bg-gray-900 relative overflow-hidden items-center justify-center p-12">
           <div className="absolute inset-0 bg-gradient-to-br from-secondary-900/90 via-gray-900/95 to-primary-900/90 z-10 mix-blend-multiply" />
           <motion.div 
             animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
             transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
             className="absolute -right-20 -top-20 w-[150%] h-[150%] bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80')] bg-cover bg-center opacity-30 blur-[2px]"
           />
           
           <div className="relative z-20 w-full max-w-md">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group"
              >
                 <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                 
                 <div className="flex items-center gap-4 mb-8">
                   <div className="bg-gradient-to-tr from-primary-400 to-primary-600 p-4 rounded-2xl shadow-lg border border-primary-300/30">
                      <HeartPulse size={36} className="text-white" />
                   </div>
                   <h1 className="text-4xl font-black text-white tracking-tight">الدرع الوردي</h1>
                 </div>

                 <p className="text-gray-300 text-lg leading-relaxed font-medium mb-10">
                   منصة ذكية متكاملة تهدف إلى دعم الأطباء في اتخاذ قرارات دقيقة ومبكرة باستخدام الذكاء الاصطناعي لتحليل البيانات وتصنيف المخاطر بيسر وتفصيل.
                 </p>

                 <div className="space-y-5">
                    <motion.div whileHover={{ x: -10 }} className="flex items-center gap-4 bg-white/5 p-5 rounded-2xl border border-white/10 backdrop-blur-sm transition-transform cursor-pointer">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shadow-inner">
                         <ShieldCheck size={24} />
                      </div>
                      <div>
                        <h4 className="text-white font-extrabold text-sm mb-1">أمان وخصوصية تامة</h4>
                        <p className="text-gray-400 text-xs font-medium">تشفير كامل لبيانات المرضى وسجلاتهم</p>
                      </div>
                    </motion.div>
                    
                    <motion.div whileHover={{ x: -10 }} className="flex items-center gap-4 bg-white/5 p-5 rounded-2xl border border-white/10 backdrop-blur-sm transition-transform cursor-pointer">
                      <div className="w-12 h-12 rounded-xl bg-primary-500/20 text-primary-400 flex items-center justify-center shadow-inner">
                         <Activity size={24} />
                      </div>
                      <div>
                        <h4 className="text-white font-extrabold text-sm mb-1">تحليل وتقييم فوري</h4>
                        <p className="text-gray-400 text-xs font-medium">تقارير لحظية تعتمد على تقنيات الذكاء الاصطناعي</p>
                      </div>
                    </motion.div>
                 </div>
              </motion.div>
           </div>

           {/* Floating abstract decorative elements */}
           <motion.div 
             animate={{ y: [0, -30, 0] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="absolute top-[15%] right-[10%] w-24 h-24 bg-gradient-to-tr from-primary-500 to-secondary-500 rounded-full blur-2xl opacity-60 z-10 mix-blend-screen"
           />
           <motion.div 
             animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
             className="absolute bottom-[20%] left-[10%] w-32 h-32 bg-gradient-to-tr from-rose-500 to-orange-500 rounded-full blur-3xl opacity-40 z-10 mix-blend-screen"
           />
        </div>

      </div>
    </div>
  );
}
