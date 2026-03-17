import React from 'react';
import { DoorClosed, LayoutGrid, Hammer, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: <DoorClosed size={48} className="text-primary mb-4" />,
    title: 'تصنيع الأبواب الخشبية',
    description: 'نصنع أبواباً خشبية داخلية وخارجية بتصاميم عصرية وكلاسيكية تناسب جميع الأذواق والمساحات.',
  },
  {
    icon: <LayoutGrid size={48} className="text-primary mb-4" />,
    title: 'تصنيع الشبابيك',
    description: 'شبابيك خشبية عالية الجودة توفر عزلاً ممتازاً وتضفي لمسة جمالية على واجهات المباني.',
  },
  {
    icon: <Hammer size={48} className="text-primary mb-4" />,
    title: 'تصنيع الأثاث الخشبي',
    description: 'غرف نوم، طاولات، خزائن، ومطابخ مصممة بعناية فائقة لتدوم طويلاً وتمنح منزلك الدفء.',
  },
  {
    icon: <Wrench size={48} className="text-primary mb-4" />,
    title: 'تصنيع حسب الطلب',
    description: 'ننفذ أي تصميم في مخيلتك بجميع المقاسات وبأدق التفاصيل التي تلبي احتياجاتك الخاصة.',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-dark mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            خدماتنا
          </motion.h2>
          <motion.div 
            className="w-24 h-1 bg-primary mx-auto rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="transform group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
