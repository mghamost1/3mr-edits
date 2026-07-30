const fs = require('fs');

const content = `import React from 'react';
import { motion } from 'motion/react';
import { useSettings } from '../hooks/useSettings';
import { Link } from 'react-router-dom';
import { ArrowRight, Headset } from 'lucide-react';

export default function SupportPage() {
  const { settings } = useSettings();
  
  const heroBg = settings?.heroBackground;
  const isVideoBg = heroBg && (heroBg.toLowerCase().endsWith('.mp4') || heroBg.toLowerCase().endsWith('.webm'));

  return (
    <div className="min-h-screen bg-neutral-950 font-sans selection:bg-[#5865F2]/30 selection:text-white relative overflow-hidden" dir="rtl">
      
      {/* Background Image / Video with Dark Blur Overlay */}
      <div className="absolute inset-0 z-0">
         {heroBg ? (
           isVideoBg ? (
             <video src={heroBg} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-30" />
           ) : (
             <img src={heroBg} alt="Background" className="w-full h-full object-cover opacity-30" />
           )
         ) : (
           <div className="absolute inset-0 bg-neutral-950"></div>
         )}
         <div className="absolute inset-0 bg-neutral-950/70 backdrop-blur-md"></div>
      </div>

      {/* Navbar for back button */}
      <nav className="fixed top-0 w-full z-50 bg-neutral-900/40 backdrop-blur-lg border-b border-neutral-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link to="/" className="flex items-center gap-2 text-neutral-400 hover:text-white font-bold transition-colors">
              <ArrowRight size={20} />
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto min-h-screen flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-6 bg-neutral-900/60 border border-neutral-800/80 px-6 py-2 rounded-full shadow-lg backdrop-blur-sm">
             <Headset className="text-[#5865F2]" size={24} />
             <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">الدعم الفني</h3>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 drop-shadow-xl">إزاي نقدر نساعدك؟</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            عندك استفسار أو مشكلة؟ تواصل مع فريق الدعم الفني، وإحنا دايماً معاك لحلها في أسرع وقت.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mx-auto">
          {/* Discord Card */}
          <motion.a
            href={settings?.discordLink && settings.discordLink !== '#' ? settings.discordLink : '#'}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            className="group flex flex-col items-center justify-center p-10 bg-neutral-900/60 hover:bg-neutral-900/80 backdrop-blur-sm border border-neutral-800 hover:border-[#5865F2]/50 rounded-3xl transition-all duration-300 shadow-2xl hover:shadow-[0_0_40px_rgba(88,101,242,0.3)] relative overflow-hidden"
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#5865F2] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <motion.div 
              animate={{ 
                y: [0, -8, 0],
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
              className="w-20 h-20 bg-neutral-800/80 group-hover:bg-[#5865F2]/20 text-neutral-400 group-hover:text-[#5865F2] rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 shadow-lg border border-neutral-700/50 group-hover:border-[#5865F2]/30"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M13.545 2.907a13.227 13.227 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.19 12.19 0 0 0-3.658 0 8.258 8.258 0 0 0-.412-.833.051.051 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.041.041 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032c.001.014.01.028.021.037a13.276 13.276 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019c.308-.42.582-.863.818-1.329a.05.05 0 0 0-.01-.059.051.051 0 0 0-.018-.011 8.875 8.875 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019c.084-.063.168-.129.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.052.052 0 0 1 .053.007c.08.066.164.132.248.195a.051.051 0 0 1-.004.085 8.254 8.254 0 0 1-1.249.594.05.05 0 0 0-.03.03.052.052 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.235 13.235 0 0 0 4.001-2.02.049.049 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.034.034 0 0 0-.02-.019Zm-8.198 7.307c-.789 0-1.438-.724-1.438-1.612 0-.889.637-1.613 1.438-1.613.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612Zm5.316 0c-.788 0-1.438-.724-1.438-1.612 0-.889.637-1.613 1.438-1.613.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612Z"/>
              </svg>
            </motion.div>
            <h4 className="text-2xl sm:text-3xl font-bold text-white mb-2">سيرفر الديسكورد</h4>
            <p className="text-neutral-400 text-center text-sm sm:text-base">أسرع طريقة للتواصل والنقاش مع الإدارة</p>
          </motion.a>

          {/* WhatsApp Card */}
          <motion.a
            href={settings?.whatsappLink && settings.whatsappLink !== '#' ? settings.whatsappLink : '#'}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            className="group flex flex-col items-center justify-center p-10 bg-neutral-900/60 hover:bg-neutral-900/80 backdrop-blur-sm border border-neutral-800 hover:border-[#25D366]/50 rounded-3xl transition-all duration-300 shadow-2xl hover:shadow-[0_0_40px_rgba(37,211,102,0.3)] relative overflow-hidden"
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#25D366] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <motion.div 
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="w-20 h-20 bg-neutral-800/80 group-hover:bg-[#25D366]/20 text-neutral-400 group-hover:text-[#25D366] rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 shadow-lg border border-neutral-700/50 group-hover:border-[#25D366]/30"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
              </svg>
            </motion.div>
            <h4 className="text-2xl sm:text-3xl font-bold text-white mb-2">جروب الواتساب</h4>
            <p className="text-neutral-400 text-center text-sm sm:text-base">تواصل سريع ومباشر لحل المشاكل</p>
          </motion.a>
        </div>
      </div>
    </div>
  );
}
`;
fs.writeFileSync('src/pages/SupportPage.tsx', content);
