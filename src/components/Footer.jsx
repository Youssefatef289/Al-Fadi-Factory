import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-20 pb-8 border-t-[8px] border-primary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          <div className="space-y-4">
            <h3 className="text-3xl font-black tracking-wider text-primary mb-6">الفادي</h3>
            <p className="text-gray-400 leading-relaxed max-w-sm text-lg">
              نقوم بتصنيع الأبواب والشبابيك والأثاث الخشبي حسب الطلب باستخدام أجود أنواع الخشب وبأفضل الأسعار مباشرة من المصنع.
            </p>
          </div>
          
          <div>
            <h4 className="text-2xl font-bold mb-6 text-light border-b-2 border-primary/50 pb-2 inline-block">روابط سريعة</h4>
            <ul className="space-y-4 text-lg">
              <li><a href="#home" className="text-gray-400 hover:text-primary transition-colors">الرئيسية</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-primary transition-colors">منتجاتنا</a></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-primary transition-colors">معرض الأعمال</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-primary transition-colors">تواصل معنا</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-2xl font-bold mb-6 text-light border-b-2 border-primary/50 pb-2 inline-block">تواصل معنا</h4>
            <ul className="space-y-4 text-gray-400 text-lg">
              <li>رقم الهاتف: <span dir="ltr" className="text-white font-medium ml-2">0127 978 1350</span></li>
              <li>مواعيد العمل: <span className="text-white font-medium ml-2">10 صباحاً حتى 10 مساءً</span></li>
              <li>العنوان: <span className="text-white font-medium ml-2">بني سويف، حي الزهور</span></li>
            </ul>
          </div>

        </div>
        
        <div className="text-center pt-8 border-t border-gray-800 text-gray-500 font-medium">
          <p>جميع الحقوق محفوظة &copy; {new Date().getFullYear()} - مصنع الفادي للأبواب الخشبية والأثاث.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
