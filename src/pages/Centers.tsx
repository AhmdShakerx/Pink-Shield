import { MapPin, Phone, Clock, ExternalLink, Shield } from 'lucide-react';
import { motion } from 'motion/react';

const dummyCenters = [
  { id: 1, name: "مؤسسة بهية للاكتشاف المبكر وعلاج سرطان الثدي", address: "شارع الهرم الرئيسي، الجيزة", phone: "16602", workingHours: "8:00 صباحاً - 10:00 مساءً", type: "مركز متخصص (مجاني)", primary: true },
  { id: 2, name: "المعهد القومي للأورام", address: "ميدان فم الخليج، القصر العيني، القاهرة", phone: "02 23626777", workingHours: "طوال أيام الأسبوع 24/7", type: "مستشفى حكومي جامعي", primary: false },
  { id: 3, name: "مستشفى سرطان الأطفال 57357", address: "السيدة زينب، القاهرة (مراكز الكبار)", phone: "19057", workingHours: "طوال أيام الأسبوع", type: "مستشفى خيري", primary: false },
  { id: 4, name: "مركز الأورام بجامعة المنصورة", address: "شارع الجمهورية، حرم جامعة المنصورة", phone: "050 2383838", workingHours: "9:00 صباحاً - 8:00 مساءً", type: "مركز جامعي", primary: false },
  { id: 5, name: "مستشفى دار الفؤاد (قسم الأورام)", address: "امتداد محور 26 يوليو، 6 أكتوبر", phone: "16370", workingHours: "العيادات: 10:00 ص - 10:00 م", type: "مستشفى خاص", primary: false },
  { id: 6, name: "مستشفى شفاء الأورمان للأورام", address: "مدينة طيبة الجديدة، الأقصر", phone: "19455", workingHours: "طوال أيام الأسبوع 24/7", type: "مستشفى خيري", primary: true },
  { id: 7, name: "مستشفى أيادي المستقبل لعلاج الأورام", address: "شارع 14 مايو، سموحة، الإسكندرية", phone: "03 4252000", workingHours: "9:00 صباحاً - 10:00 مساءً", type: "مستشفى خيري", primary: true },
  { id: 8, name: "معهد جنوب مصر للأورام", address: "شارع الميثاق، مدينة أسيوط", phone: "088 2344000", workingHours: "8:00 صباحاً - 8:00 مساءً", type: "مركز جامعي", primary: false },
  { id: 9, name: "مركز أورام طنطا", address: "شارع الجيش، طنطا، الغربية", phone: "040 3315000", workingHours: "9:00 صباحاً - 6:00 مساءً", type: "مستشفى حكومي", primary: false },
  { id: 10, name: "مستشفى وادي النيل", address: "كوبري القبة، القاهرة", phone: "16888", workingHours: "العيادات: 9:00 ص - 9:00 م", type: "مستشفى خاص", primary: false },
  { id: 11, name: "مركز أورام أسوان", address: "طريق السادات، أسوان", phone: "097 2320000", workingHours: "9:00 صباحاً - 5:00 مساءً", type: "مستشفى حكومي", primary: false },
  { id: 12, name: "مستشفى السلام الدولي", address: "المعادي، كورنيش النيل، القاهرة", phone: "19885", workingHours: "طوال أيام الأسبوع 24/7", type: "مستشفى خاص", primary: false },
  { id: 13, name: "معهد الأورام بسوهاج", address: "مدينة سوهاج الطبية، سوهاج", phone: "093 4599000", workingHours: "8:00 صباحاً - 7:00 مساءً", type: "مركز جامعي", primary: false },
  { id: 14, name: "مستشفى كليوباترا (عيادات الأورام)", address: "مصر الجديدة، القاهرة", phone: "19668", workingHours: "10:00 صباحاً - 10:00 مساءً", type: "مستشفى خاص", primary: false },
  { id: 15, name: "مركز أورام دمنهور", address: "شارع عبد السلام الشاذلي، دمنهور", phone: "045 3300000", workingHours: "8:00 صباحاً - 5:00 مساءً", type: "مستشفى حكومي", primary: false }
];

export function Centers() {
  return (
    <div className="bg-[#fcfcfd] min-h-[calc(100vh-80px)] py-16 relative overflow-hidden">
      {/* Decorative blurry backgrounds */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-secondary-100 rounded-full blur-[120px] opacity-60 -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-primary-100 rounded-full blur-[120px] opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
           <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">دليل مراكز الرعاية والعلاج</h1>
           <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
             قائمة بمراكز متخصصة في الاكتشاف المبكر وعلاج سرطان الثدي لتقديم الرعاية اللازمة لكِ على يد <span className="font-bold text-gray-800">أفضل المختصين</span>.
           </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dummyCenters.map((center, idx) => (
            <motion.div 
              key={center.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15, type: "spring", stiffness: 100 }}
              whileHover={{ y: -10 }}
              className={`bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border relative group transition-all ${
                center.primary ? 'border-primary-300 ring-4 ring-primary-50' : 'border-gray-100'
              }`}
            >
              {center.primary && (
                 <div className="absolute top-0 right-8 -translate-y-1/2 bg-gradient-to-r from-primary-600 to-primary-500 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                   <Shield size={14} /> الخيار الأبرز
                 </div>
              )}

              <div className="mb-6">
                <span className="inline-block px-4 py-1.5 bg-gray-50 text-gray-600 border border-gray-200 text-xs font-bold rounded-full mb-4">
                  {center.type}
                </span>
                <h3 className="text-2xl font-bold text-gray-900 leading-snug">{center.name}</h3>
              </div>

              <div className="space-y-4 mb-8">
                 <div className="flex items-start gap-4 text-gray-600">
                    <div className="bg-primary-50 p-2 rounded-xl text-primary-500 mt-0.5"><MapPin size={18} /></div>
                    <span className="text-base leading-relaxed pt-1">{center.address}</span>
                 </div>
                 
                 <div className="flex items-center gap-4 text-gray-600">
                    <div className="bg-secondary-50 p-2 rounded-xl text-secondary-500"><Phone size={18} /></div>
                    <span className="text-base font-bold pt-1" dir="ltr">{center.phone}</span>
                 </div>

                 <div className="flex items-center gap-4 text-gray-600">
                    <div className="bg-emerald-50 p-2 rounded-xl text-emerald-500"><Clock size={18} /></div>
                    <span className="text-base pt-1">{center.workingHours}</span>
                 </div>
              </div>

              <motion.button 
                 whileHover={{ scale: 1.03 }}
                 whileTap={{ scale: 0.97 }}
                 className="w-full relative group/btn flex items-center justify-center gap-3 text-base font-bold text-white bg-gradient-to-l from-gray-900 to-gray-800 py-4 rounded-2xl transition-all shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_15px_30px_rgba(236,72,153,0.3)] hover:from-primary-600 hover:to-primary-500 overflow-hidden"
              >
                 <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] skew-x-[-30deg] group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                 <span className="relative flex items-center gap-2">
                   احجز موعد أو اتصل 
                   <ExternalLink size={18} className="transform group-hover/btn:rotate-12 group-hover/btn:scale-110 transition-transform duration-300" />
                 </span>
              </motion.button>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
