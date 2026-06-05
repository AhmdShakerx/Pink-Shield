import { useState, FormEvent, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UploadCloud, CheckCircle, AlertTriangle, Info, Clock, ArrowRight } from 'lucide-react';
import { savePatient, type RiskLevel } from '../lib/storage';

export function Assessment() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<RiskLevel | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    familyHistory: false,
    symptoms: [] as string[],
    hasXRay: false,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('');

  const symptomsList = [
    'كتلة أو سماكة في الثدي',
    'إفرازات غير طبيعية',
    'تغير في حجم أو شكل الثدي',
    'تغير في لون الجلد',
    'ألم مستمر'
  ];

  const handleSymptomChange = (symptom: string) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom]
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }

    setIsSubmitting(true);
    // Simulate AI processing time
    setTimeout(() => {
       const patient = savePatient({
          name: formData.name || 'مريضة غير معروفة',
          age: parseInt(formData.age) || 30,
          phone: formData.phone || 'غير محدد',
          familyHistory: formData.familyHistory,
          symptoms: formData.symptoms,
          hasXRay: formData.hasXRay,
       });
       setResult(patient.riskLevel);
       setIsSubmitting(false);
       setStep(4);
    }, 2500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
      setFormData(prev => ({ ...prev, hasXRay: true }));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFileName(e.dataTransfer.files[0].name);
      setFormData(prev => ({ ...prev, hasXRay: true }));
    }
  };

  return (
    <div className="bg-[#fcfcfd] min-h-[calc(100vh-80px)] py-16 relative overflow-hidden flex items-center">
      {/* Decorative blurry backgrounds */}
      <div className="absolute top-[20%] left-[10%] w-[600px] h-[600px] bg-primary-100/60 rounded-full blur-[150px] -z-10" />
      <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-secondary-100/60 rounded-full blur-[150px] -z-10" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-l from-gray-900 to-gray-600 mb-4 tracking-tight">التقييم الذكي الأولي</h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            هذا التقييم يعتمد على <span className="font-bold text-gray-800">خوارزميات الذكاء الاصطناعي</span> للمساعدة في توجيهك، ولا يغني عن زيارة الطبيب.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] border border-white overflow-hidden"
        >
          
          {/* Progress Bar */}
          {step < 4 && (
             <div className="bg-white/50 px-10 py-6 border-b border-gray-100/50 flex justify-between items-center relative backdrop-blur-sm">
               <div className="absolute top-1/2 left-10 right-10 h-1.5 bg-gray-100 rounded-full -z-0 -translate-y-1/2" />
               <div className="absolute top-1/2 right-10 h-1.5 bg-gradient-to-l from-primary-600 to-primary-400 rounded-full transition-all duration-700 ease-in-out -z-0 -translate-y-1/2" style={{ width: `${((step - 1) / 2) * 100}%`, left: 'auto' }} />
               
               {[1, 2, 3].map(i => (
                 <div key={i} className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center font-bold transition-all duration-500 shadow-sm ${
                   step >= i ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white transform scale-110' : 'bg-white text-gray-400 border-2 border-gray-100'
                 }`}>
                   {i < step ? <CheckCircle size={24} /> : i}
                 </div>
               ))}
             </div>
          )}

          <div className="p-10">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.4 }}>
                  <h2 className="text-3xl font-extrabold text-gray-900 mb-8">البيانات الشخصية</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">الاسم بالكامل</label>
                      <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-0 focus:border-primary-500 outline-none transition-all text-lg font-medium" placeholder="ادخال الاسم" />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">العمر</label>
                        <input type="number" min="18" max="100" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} required className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-0 focus:border-primary-500 outline-none transition-all text-lg font-medium" placeholder="العمر" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">رقم الهاتف</label>
                        <input type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} required className="w-full px-5 py-4 rounded-2xl border-2 border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-0 focus:border-primary-500 outline-none transition-all text-lg font-medium dir-ltr text-right" placeholder="01X XXXX XXXX" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.4 }}>
                  <h2 className="text-3xl font-extrabold text-gray-900 mb-8">الأعراض والتاريخ الطبي</h2>
                  
                  <motion.div whileHover={{ scale: 1.01 }} className="mb-8 p-6 bg-gradient-to-r from-primary-50 to-rose-50 border border-primary-100/50 rounded-2xl shadow-sm">
                     <label className="flex items-center gap-4 cursor-pointer">
                       <div className="relative flex items-center justify-center">
                         <input type="checkbox" checked={formData.familyHistory} onChange={e => setFormData({...formData, familyHistory: e.target.checked})} className="w-6 h-6 text-primary-600 border-gray-300 rounded focus:ring-primary-500 transition-all cursor-pointer" />
                       </div>
                       <span className="text-gray-900 font-bold text-lg">هل يوجد تاريخ عائلي للإصابة بسرطان الثدي؟</span>
                     </label>
                  </motion.div>

                  <div>
                     <label className="block text-base font-bold text-gray-700 mb-4">هل تعانين من أي من الأعراض التالية؟ <span className="text-gray-400 font-normal">(اختياري)</span></label>
                     <div className="space-y-3">
                        {symptomsList.map(symptom => (
                          <motion.label 
                            whileHover={{ x: -4 }}
                            key={symptom} 
                            className={`flex items-center gap-4 p-4 border-2 rounded-2xl cursor-pointer transition-all ${
                              formData.symptoms.includes(symptom) ? 'border-primary-500 bg-primary-50/50' : 'border-gray-100 bg-white hover:border-primary-200'
                            }`}
                          >
                            <input 
                              type="checkbox" 
                              checked={formData.symptoms.includes(symptom)}
                              onChange={() => handleSymptomChange(symptom)}
                              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500" 
                            />
                            <span className={`font-medium ${formData.symptoms.includes(symptom) ? 'text-primary-700 font-bold' : 'text-gray-700'}`}>{symptom}</span>
                          </motion.label>
                        ))}
                     </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.4 }}>
                  <h2 className="text-3xl font-extrabold text-gray-900 mb-4">المرفقات الطبية</h2>
                  <p className="text-gray-500 mb-8 text-lg font-light">إذا أجريتِ أشعة ماموجرام أو تحاليل طبية سابقة، يرجى إرفاقها لمساعدة نموذج الذكاء الاصطناعي والطبيب في التقييم بدقة لضمان راحتكِ.</p>
                  
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`border-2 border-dashed rounded-[2rem] p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${fileName ? 'border-primary-400 bg-primary-50/50' : 'border-gray-200 bg-gray-50/50 hover:bg-gray-100/50 hover:border-gray-300'}`}
                    onDragOver={e => e.preventDefault()}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                     <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".pdf,.jpg,.jpeg,.png" />
                     
                     <div className={`p-5 rounded-3xl mb-6 shadow-sm transition-colors ${fileName ? 'bg-primary-100 text-primary-600' : 'bg-white text-gray-400 border border-gray-100'}`}>
                       <UploadCloud size={40} />
                     </div>
                     
                     {fileName ? (
                       <div>
                         <p className="text-primary-700 font-bold text-xl">{fileName}</p>
                         <p className="text-base text-primary-500 mt-2 font-medium">تم إرفاق الملف بنجاح، انقر لتغييره</p>
                       </div>
                     ) : (
                       <div>
                         <p className="text-gray-800 font-bold text-xl">اسحب وأفلت الملفات هنا أو انقر للاختيار</p>
                         <p className="text-base text-gray-500 mt-2">يدعم PDF, JPG, PNG بحجم أقصى 10MB</p>
                       </div>
                     )}
                  </motion.div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div key="step4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 80 }}>
                   <div className="text-center py-10">
                      {result === 'High' && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-gradient-to-br from-rose-400 to-rose-600 text-white w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-rose-500/30">
                           <AlertTriangle size={48} />
                        </motion.div>
                      )}
                      {result === 'Moderate' && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-gradient-to-br from-amber-400 to-amber-600 text-white w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-amber-500/30">
                           <Info size={48} />
                        </motion.div>
                      )}
                      {result === 'Safe' && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-gradient-to-br from-emerald-400 to-emerald-600 text-white w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-500/30">
                           <CheckCircle size={48} />
                        </motion.div>
                      )}

                      <h2 className="text-4xl font-extrabold text-gray-900 mb-6">تم إرسال بياناتك بنجاح</h2>
                      
                      <div className="bg-gray-50/80 rounded-3xl p-8 mb-10 text-right max-w-xl mx-auto border border-gray-100">
                        <p className="text-gray-800 text-xl leading-relaxed mb-4 font-medium">
                          لقد قام الذكاء الاصطناعي بتحليل البيانات المبدئية وتم تصنيف الحالة، وسيتم مراجعة الملف بواسطة عيادة متخصصة.
                        </p>
                        <p className="text-gray-500 text-base leading-relaxed">
                          سيتم التواصل معك قريباً عبر رقم الهاتف (<span className="font-bold" dir="ltr">{formData.phone}</span>) أو يمكنك حجز موعد في أقرب مركز عبر دليل المراكز.
                        </p>
                      </div>

                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => window.location.href='/centers'} 
                        className="relative group overflow-hidden inline-flex items-center gap-3 bg-gray-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-gray-800 transition shadow-xl text-lg"
                      >
                        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] skew-x-[-30deg] group-hover:animate-[shimmer_1.5s_infinite]" />
                        <span className="relative flex items-center gap-2">
                          استعراض دليل المراكز
                          <ArrowRight size={20} className="group-hover:-translate-x-1 transition-transform" />
                        </span>
                      </motion.button>
                   </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons for steps 1-3 */}
            {step < 4 && (
              <div className="mt-12 flex gap-4 border-t border-gray-100 pt-8">
                {step > 1 && (
                  <motion.button 
                    whileHover={{ backgroundColor: "#f3f4f6" }}
                    whileTap={{ scale: 0.95 }}
                    type="button" 
                    onClick={() => setStep(step - 1)} 
                    className="px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-2xl font-bold transition" 
                    disabled={isSubmitting}
                  >
                    السابق
                  </motion.button>
                )}
                
                <motion.button 
                  whileHover={!isSubmitting && (step !== 1 || (formData.name && formData.age && formData.phone)) ? { scale: 1.02, boxShadow: "0 10px 25px -5px rgba(236, 72, 153, 0.4)" } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                  onClick={handleSubmit} 
                  disabled={isSubmitting || (step === 1 && (!formData.name || !formData.age || !formData.phone))}
                  className="relative group overflow-hidden flex-1 bg-gradient-to-l from-primary-600 to-primary-500 text-white px-8 py-4 rounded-2xl font-bold transition flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg text-lg"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[150%] skew-x-[-30deg] group-hover:animate-[shimmer_1.5s_infinite]" />
                  <span className="relative flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <><Clock className="animate-spin" size={24} /> جاري تحليل البيانات...</>
                    ) : (
                      step === 3 ? 'إرسال واستخراج التقييم' : 'التالي والمتابعة'
                    )}
                  </span>
                </motion.button>
              </div>
            )}
            
          </div>
        </motion.div>

      </div>
    </div>
  );
}
