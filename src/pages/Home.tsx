import { Link } from 'react-router-dom';
import { ShieldCheck, Brain, Stethoscope, ArrowLeft, HeartPulse, Sparkles, Activity } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';

export function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] overflow-hidden relative">
      {/* Animated Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full mix-blend-multiply filter blur-[100px] opacity-40 bg-primary-200 animate-pulse-slow z-0 pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full mix-blend-multiply filter blur-[100px] opacity-30 bg-secondary-200 animate-pulse-slow z-0 pointer-events-none" style={{ animationDelay: '2s' }} />

      {/* Hero Section */}
      <section className="relative flex-1 flex items-center pt-24 pb-32 md:pt-32 md:pb-40 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md shadow-sm border border-primary-100 text-primary-600 text-sm font-bold mb-8">
                <Sparkles size={16} className="text-primary-500" /> تقنية مدعومة بالذكاء الاصطناعي
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.2] mb-6">
                الدرع <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">الوردي</span>
                <br />
                <span className="text-4xl md:text-5xl lg:text-6xl text-gray-700 font-bold">للكشف المبكر والتوعية</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed font-light">
                نجمع بين <span className="font-semibold text-gray-800">العناية الإنسانية</span> وقوة <span className="font-semibold text-gray-800">الذكاء الاصطناعي</span> لنقدم لكِ تقييماً ذكياً وتوجيهاً آمناً نحو حياة صحية أفضل.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <Link to="/assessment">
                  <motion.button 
                    whileHover={{ scale: 1.03, boxShadow: "0 20px 40px -10px rgba(236, 72, 153, 0.5)" }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full sm:w-auto relative group overflow-hidden inline-flex justify-center items-center gap-3 bg-gradient-to-l from-primary-600 to-primary-400 text-white px-10 py-4 rounded-2xl font-bold shadow-xl transition-all duration-300 text-lg border border-primary-400/50"
                  >
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[150%] skew-x-[-30deg] group-hover:animate-[shimmer_1.5s_infinite]" />
                    <span className="relative flex items-center gap-3">
                      <Brain size={24} className="group-hover:scale-110 transition-transform duration-300" />
                      ابدأ التقييم الذكي
                    </span>
                  </motion.button>
                </Link>
                <Link to="/education">
                  <motion.button 
                    whileHover={{ scale: 1.03, backgroundColor: "#ffffff", boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.08)" }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full sm:w-auto relative group overflow-hidden inline-flex justify-center items-center gap-3 bg-white/80 backdrop-blur-md text-gray-800 border-[1.5px] border-gray-200 px-10 py-4 rounded-2xl font-bold shadow-lg transition-all duration-300 text-lg"
                  >
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-primary-50/50 to-transparent -translate-x-[150%] skew-x-[-30deg] group-hover:animate-[shimmer_1.5s_infinite]" />
                    <span className="relative flex items-center gap-3">
                      معلومات وتوعية
                      <ArrowLeft size={22} className="text-gray-400 group-hover:text-primary-500 group-hover:-translate-x-2 transition-all duration-300" />
                    </span>
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            <motion.div 
              className="relative hidden lg:block"
              style={{ y }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-300 to-secondary-300 rounded-[3rem] blur-3xl opacity-20 transform rotate-6"></div>
              
              <div className="relative z-10 w-full aspect-square max-w-lg mx-auto">
                {/* Central Floating Card */}
                <motion.div 
                   className="absolute inset-0 bg-white/40 backdrop-blur-2xl border border-white/60 rounded-[3rem] shadow-2xl flex flex-col items-center justify-center p-10 z-20 animate-float"
                >
                   <div className="absolute top-8 left-8 w-4 h-4 rounded-full bg-primary-400/50 blur-sm" />
                   <div className="absolute bottom-12 right-12 w-6 h-6 rounded-full bg-secondary-400/50 blur-md" />
                   
                   <motion.div 
                     initial={{ scale: 0 }}
                     animate={{ scale: 1 }}
                     transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                     className="bg-gradient-to-br from-primary-400 to-primary-600 p-8 rounded-[2rem] text-white shadow-xl shadow-primary-500/30 mb-8"
                   >
                      <HeartPulse size={80} strokeWidth={1.5} className="animate-pulse" />
                   </motion.div>
                   <h3 className="text-3xl font-extrabold text-gray-800 mb-3 tracking-tight">صحتكِ أولوية</h3>
                   <p className="text-center text-gray-600 text-lg font-medium">الكشف المبكر يرفع نسبة الشفاء إلى 95%</p>
                </motion.div>

                {/* Satellite Floating Elements */}
                <motion.div 
                  className="absolute -right-8 top-12 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 z-30 animate-float-delayed flex items-center gap-4"
                >
                  <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">الذكاء الاصطناعي</p>
                    <p className="text-sm font-bold text-gray-900">تقييم موثوق</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="absolute -left-12 bottom-24 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 z-30 animate-float flex items-center gap-4"
                  style={{ animationDelay: '1s' }}
                >
                  <div className="bg-secondary-100 p-3 rounded-xl text-secondary-600">
                    <Activity size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">الاستجابة السريعة</p>
                    <p className="text-sm font-bold text-gray-900">تواصل مباشر</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white/80 backdrop-blur-2xl py-24 relative z-20 border-t border-white shadow-[0_-20px_40px_-20px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">لماذا الدرع الوردي؟</h2>
            <p className="text-gray-500 text-lg">منظومة متكاملة صُممت خصيصاً لدعمكِ في كل خطوة.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Brain size={28} />, color: "primary", title: "تقييم ذكي فوري", desc: "خوارزميات متطورة تحلل الأعراض والتاريخ الطبي لتقديم قراءة مبدئية دقيقة وموثوقة." },
              { icon: <Stethoscope size={28} />, color: "secondary", title: "ربط مباشر مع الأطباء", desc: "نصلكِ فوراً بأطباء مختصين لمراجعة حالتكِ وإرشادكِ للخطوات الطبية الصحيحة." },
              { icon: <HeartPulse size={28} />, color: "rose", title: "دعم مستمر وتوعية", desc: "نوفر لكِ مكتبة شاملة من المعلومات الطبية الموثوقة والدعم النفسي اللازم." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[2rem] p-8 shadow-xl shadow-gray-200/40 border border-gray-100 group transition-all"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-500 ${
                  feature.color === 'primary' ? 'bg-primary-50 text-primary-500 group-hover:bg-primary-500 group-hover:text-white' : 
                  feature.color === 'secondary' ? 'bg-secondary-50 text-secondary-500 group-hover:bg-secondary-500 group-hover:text-white' : 
                  'bg-rose-50 text-rose-500 group-hover:bg-rose-500 group-hover:text-white'
                }`}>
                   {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg font-light">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}