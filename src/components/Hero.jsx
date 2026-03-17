import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center bg-dark overflow-hidden">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-50 mix-blend-overlay hover:mix-blend-normal transition-all duration-[2000ms]"
        style={{ backgroundImage: "url('/images/door/door (33).jpeg')" }}
      />
      
      {/* Gradient Overlay for better text readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent" />
      
      <div className="container mx-auto px-4 z-10 text-center flex flex-col items-center mt-16">
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight drop-shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          الفادي للأبواب <br className="hidden md:block" /> الخشبية والأثاث
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-3xl text-light max-w-4xl mb-12 leading-relaxed drop-shadow-md opacity-90 font-medium"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          نقوم بتصنيع الأبواب والشبابيك والأثاث الخشبي حسب الطلب باستخدام أجود أنواع الخشب وبأفضل الأسعار مباشرة من المصنع.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a 
            href="https://wa.me/201279781350"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white px-10 py-4 rounded-full text-xl font-bold transition-transform hover:-translate-y-1 shadow-[0_10px_30px_rgba(34,197,94,0.3)] flex items-center justify-center gap-2"
          >
            تواصل عبر واتساب
          </a>
          <a 
            href="tel:01279781350"
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-dark px-10 py-4 rounded-full text-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2"
          >
            اتصل الآن
          </a>
        </motion.div>
      </div>
      
      {/* Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-[30px] h-[50px] rounded-full border-2 border-white flex justify-center p-2 opacity-70">
          <div className="w-[4px] h-[8px] rounded-full bg-white animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
