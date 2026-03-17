import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const features = [
  'البيع مباشرة بسعر المصنع بدون وسطاء',
  'تصنيع حسب الطلب وبأي تصميم تريده',
  'استخدام خامات طبيعية وأخشاب عالية الجودة',
  'تنفيذ كافة المقاسات بدقة متناهية',
  'خبرة طويلة في صناعة الأبواب والأثاث',
  'التسليم في الموعد المحدد',
];

const WhyUs = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute -left-40 top-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-16 relative z-10">
        <motion.div 
          className="w-full md:w-1/2"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] h-[600px] border-4 border-white">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform hover:scale-105 duration-700"
              style={{ backgroundImage: "url('/images/door/door (26).jpeg')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-dark/60 via-transparent to-transparent" />
          </div>
        </motion.div>
        
        <div className="w-full md:w-1/2">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-dark mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            لماذا تختار <span className="text-primary tracking-wide">مصنع الفادي</span>؟
          </motion.h2>
          <motion.div 
            className="w-20 h-1 bg-primary rounded-full mb-10"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          
          <div className="space-y-6">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                className="flex items-center gap-4 bg-light/80 backdrop-blur-sm p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-transparent hover:border-primary/20"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="bg-primary/10 p-2 rounded-full">
                  <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0" />
                </div>
                <span className="text-xl font-medium text-dark">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
