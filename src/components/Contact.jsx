import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-dark mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            تواصل معنا
          </motion.h2>
          <motion.div 
            className="w-24 h-1 bg-primary mx-auto rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-light rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-100 max-w-6xl mx-auto">
          
          {/* Contact Details */}
          <div className="p-10 md:p-14 flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-dark mb-10">نحن هنا لخدمتك</h3>
            
            <div className="space-y-8">
              <motion.div 
                className="flex items-start gap-5"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="bg-primary/10 p-4 rounded-2xl flex-shrink-0">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-dark mb-2">رقم الهاتف والواتساب</h4>
                  <a href="tel:01279781350" className="text-xl font-medium text-gray-600 hover:text-primary transition-colors inline-block" dir="ltr">
                    0127 978 1350
                  </a>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-start gap-5"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="bg-primary/10 p-4 rounded-2xl flex-shrink-0">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-dark mb-2">مواعيد العمل</h4>
                  <p className="text-xl font-medium text-gray-600">من 10 صباحاً حتى 10 مساءً</p>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-start gap-5"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="bg-primary/10 p-4 rounded-2xl flex-shrink-0">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-dark mb-2">العنوان</h4>
                  <p className="text-lg font-medium text-gray-600 leading-relaxed">
                    بني سويف – حي الزهور – الشارع الذي ناصيته هايبر الغيث وسنترال الوزير – في منتصف الشارع بجوار الحضانة.
                  </p>
                </div>
              </motion.div>
            </div>

            <motion.div 
              className="mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <a 
                href="https://maps.google.com/?q=بني+سويف+حي+الزهور" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-dark hover:bg-black text-white px-8 py-4 rounded-full text-lg font-bold transition-transform shadow-md hover:shadow-xl hover:-translate-y-1"
              >
                <MapPin size={24} />
                افتح الموقع على خرائط جوجل
              </a>
            </motion.div>
          </div>

          {/* Image Side */}
          <div 
            className="hidden lg:block bg-cover bg-center min-h-[500px]"
            style={{ backgroundImage: "url('/images/dining table/dining table (8).jpeg')" }}
          />

        </div>
      </div>
    </section>
  );
};

export default Contact;
