import React from 'react';
import { motion } from 'framer-motion';

const woodTypes = [
  {
    name: 'موسكي سويد',
    image: '/images/door/door (1).jpeg',
    desc: 'خشب ذو صلابة جيدة ومظهر طبيعي ممتاز.',
  },
  {
    name: 'زـــان',
    image: '/images/door/door (2).jpeg',
    desc: 'من أقوى الأخشاب ويتميز بثبات أبعاده وتحمله القوي.',
  },
  {
    name: 'أرو',
    image: '/images/door/door (3).jpeg',
    desc: 'خشب فخم جداً يعطي مظهراً كلاسيكياً فاخراً.',
  },
  {
    name: 'عزايزي',
    image: '/images/door/door (6).jpeg',
    desc: 'ممتاز في مقاومة العوامل الجوية ومناسب للخارج.',
  },
  {
    name: 'بيتش باين',
    image: '/images/door/door (8).jpeg',
    desc: 'خشب صلب يتميز بعروقه الواضحة والجميلة.',
  },
];

const WoodTypes = () => {
  return (
    <section id="wood-types" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-dark mb-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              أنواع الخشب المستخدمة
            </motion.h2>
            <motion.div 
              className="w-24 h-1 bg-primary rounded-full mb-6"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            />
            <motion.p 
              className="text-lg text-gray-600"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              ننتقي في مصنع الفادي أفضل أنواع الأخشاب الطبيعية لضمان جودة الأبواب والأثاث وتحمله لعشرات السنين.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {woodTypes.map((wood, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-md cursor-pointer h-80"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${wood.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent transition-opacity duration-300" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-white mb-2">{wood.name}</h3>
                <p className="text-light/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{wood.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WoodTypes;
