import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-light">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img 
                src="/images/door/door (9).jpeg" 
                alt="مصنع الفادي للأخشاب" 
                className="rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] relative z-10 w-full object-cover h-[500px]"
              />
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-primary/20 rounded-full blur-3xl z-0" />
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-secondary/30 rounded-full blur-3xl z-0" />
            </div>
          </motion.div>
          
          <div className="w-full lg:w-1/2">
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-dark mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              عن مصنع الفادي للأخشاب
            </motion.h2>
            <motion.div 
              className="w-24 h-1 bg-primary rounded-full mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            />
            
            <motion.div 
              className="space-y-6 text-lg text-gray-700 leading-relaxed font-medium"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p>
                نحن في مصنع <strong>الفادي للأبواب الخشبية والأثاث</strong>، نعتز بتاريخنا الطويل وخبرتنا العميقة في صناعة وتشكيل الأخشاب.
              </p>
              <p>
                نقوم بتصنيع الأبواب والشبابيك والأثاث الخشبي داخل مصنعنا باستخدام أفضل أنواع الأخشاب الطبيعية وبأعلى معايير الجودة المتاحة في السوق. نلتزم بتقديم منتجات تدوم طويلاً وتضيف لمسة من الرقي لمنزلك.
              </p>
              <p>
                نتميز بتنفيذ جميع المقاسات والتصميمات حسب طلب العميل، حيث نحول أفكارك إلى واقع ملموس، مع ضمان بيع المنتجات مباشرة من المصنع إليك لتستمتع بأفضل الأسعار التنافسية.
              </p>
            </motion.div>
            
            <motion.div 
              className="mt-10 flex gap-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="border-r-4 border-primary pr-4">
                <div className="text-4xl font-black text-dark mb-1">+20</div>
                <div className="text-gray-500 font-medium">عاماً من الخبرة</div>
              </div>
              <div className="border-r-4 border-primary pr-4">
                <div className="text-4xl font-black text-dark mb-1">100%</div>
                <div className="text-gray-500 font-medium">جودة مضمونة</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
