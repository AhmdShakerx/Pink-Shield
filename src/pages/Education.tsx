import { motion } from 'motion/react';
import { BookOpen, AlertCircle, PhoneCall, Hand, Heart, SmileIcon, ChevronLeft } from 'lucide-react';

export function Education() {
  const sections = [
    {
      id: 'what-is',
      icon: <BookOpen size={32} />,
      color: "from-primary-400 to-primary-600",
      bgLight: "bg-primary-50",
      textCol: "text-primary-600",
      title: 'ما هو سرطان الثدي؟',
      content: 'سرطان الثدي هو مرض تنمو فيه خلايا الثدي بشكل غير طبيعي وتخرج عن السيطرة. هناك أنواع مختلفة من سرطان الثدي، وتعتمد على أي الخلايا في الثدي تتحول إلى سرطان. يمكن أن يبدأ سرطان الثدي في أجزاء مختلفة من الثدي. الكشف المبكر هو أفضل وسيلة للحماية والعلاج الفعال.',
    },
    {
      id: 'symptoms',
      icon: <AlertCircle size={32} />,
      color: "from-rose-400 to-rose-600",
      bgLight: "bg-rose-50",
      textCol: "text-rose-600",
      title: 'الأعراض الشائعة التي يجب الانتباه لها',
      content: 'من المهم جداً ملاحظة أي تغييرات تطرأ على الثدي، ومن أبرز هذه الأعراض: ظهور كتلة صلبة غير مؤلمة في الثدي أو تحت الإبط، تغير في حجم أو شكل الثدي، إفرازات غير طبيعية من الحلمة (خاصة الدموية)، تغير في لون أو ملمس الجلد، وانقلاب الحلمة.',
    },
    {
      id: 'when-to-call',
      icon: <PhoneCall size={32} />,
      color: "from-secondary-400 to-secondary-600",
      bgLight: "bg-secondary-50",
      textCol: "text-secondary-600",
      title: 'متى يجب عليكِ الاتصال بالطبيب؟',
      content: 'يجب استشارة الطبيب المختص فوراً إذا لاحظتِ وجود كتلة جديدة أو سماكة في الثدي لا تختفي مع الدورة الشهرية، أو إذا كان هناك ألم مستمر لا علاقة له بدورتك، أو إذا لاحظتِ تغيرات مفاجئة وسريعة في جلد الثدي مثل الاحمرار والانتفاخ الشديد.',
    },
    {
      id: 'self-exam',
      icon: <Hand size={32} />,
      color: "from-primary-500 to-rose-500",
      bgLight: "bg-pink-50",
      textCol: "text-primary-600",
      title: 'كيفية عمل الفحص الذاتي للثدي',
      content: 'يُنصح بإجراء الفحص الذاتي مرة كل شهر. قفي أمام المرآة وابحثي عن أي تغيرات بصرية، ثم ارفعي ذراعيكِ ولاحظي الجوانب. بعد ذلك، استخدمي باطن أصابعك الثلاثة الوسطى وافحسي الثدي بحركات دائرية وتأكدي من تغطية الثدي كاملاً ومنطقة تحت الإبط.',
    },
    {
      id: 'prevention',
      icon: <Heart size={32} />,
      color: "from-emerald-400 to-emerald-600",
      bgLight: "bg-emerald-50",
      textCol: "text-emerald-600",
      title: 'الوقاية وأسلوب الحياة الصحي',
      content: 'رغم أنه لا توجد طريقة مؤكدة للوقاية من سرطان الثدي، إلا أن اتخاذ بعض الإجراءات قد يقلل من المخاطر. يشمل ذلك: الحفاظ على وزن صحي، ممارسة النشاط البدني بانتظام، اتباع نظام غذائي غني بالفواكه والخضروات، الرضاعة الطبيعية، وتجنب التدخين.',
    },
    {
      id: 'support',
      icon: <SmileIcon size={32} />,
      color: "from-amber-400 to-amber-600",
      bgLight: "bg-amber-50",
      textCol: "text-amber-600",
      title: 'الدعم النفسي للمريضة',
      content: 'المعركة ضد سرطان الثدي ليست جسدية فقط، بل نفسية أيضاً. تلعب الأسرة والأصدقاء دوراً حاسماً في تقديم الدعم العاطفي. من الطبيعي الشعور بالخوف والقلق، لذا يُنصح بالانضمام لمجموعات الدعم ومشاركة المشاعر بصدق وتبادل قصص التعافي لبث الأمل.',
    }
  ];

  return (
    <div className="bg-[#fcfcfd] min-h-[calc(100vh-80px)] py-16 relative overflow-hidden">
      {/* Decorative blurry backgrounds */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-100 rounded-full blur-[120px] opacity-60 -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary-100 rounded-full blur-[120px] opacity-50 -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 relative"
        >
           <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-l from-gray-900 to-gray-600 mb-6 tracking-tight">التوعية والتعليم</h1>
           <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed">
             المعرفة هي <span className="font-bold text-primary-600">خط الدفاع الأول</span>. تعرفي على كل ما يخص صحتك، طرق الوقاية، وأهمية الكشف المبكر لحياة صحية وآمنة.
           </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {sections.map((section, index) => (
            <motion.div 
              key={section.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, type: "spring", stiffness: 100 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group bg-white/70 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-white/80 transition-all flex flex-col relative overflow-hidden"
            >
               {/* Hover effect gradient overlay */}
               <div className={`absolute inset-0 bg-gradient-to-br ${section.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />

               <div className="flex items-start gap-6 mb-6 relative z-10">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${section.color} text-white shadow-lg shadow-gray-200/50 transform group-hover:rotate-6 transition-transform duration-500`}>
                    {section.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 leading-snug mt-2">{section.title}</h2>
               </div>
               
               <p className="text-gray-600 leading-loose text-lg font-light text-justify relative z-10 flex-1">
                 {section.content}
               </p>
               
               <div className="mt-8 flex justify-end relative z-10">
                 <button className={`inline-flex items-center gap-2 text-sm font-bold ${section.textCol} ${section.bgLight} px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300`}>
                   اقرأ المزيد <ChevronLeft size={16} />
                 </button>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
