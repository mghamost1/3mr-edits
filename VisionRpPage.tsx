import React from 'react';
import { motion } from 'motion/react';
import { useSettings } from '../hooks/useSettings';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Globe } from 'lucide-react';

export default function VisionRpPage() {
  const { settings } = useSettings();

  return (
    <div className="min-h-screen bg-neutral-950 font-sans selection:bg-red-500/30 selection:text-white" dir="rtl">
      {/* Navbar for back button */}
      <nav className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-md border-b border-red-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 text-red-500 hover:text-red-400 font-bold transition-colors">
              <ArrowRight size={20} />
              العودة للرئيسية
            </Link>
            <div className="text-xl font-black text-red-500 tracking-wider">VISION RP</div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto min-h-screen flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full flex flex-col items-center text-center space-y-12"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-red-600/20 blur-[50px] rounded-full w-48 h-48 sm:w-64 sm:h-64 mx-auto"></div>
            {settings?.visionRpLogo ? (
              <motion.img 
                src={settings.visionRpLogo} 
                alt="Vision RP" 
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut" 
                }}
                className="w-48 h-48 sm:w-64 sm:h-64 object-contain relative z-10 drop-shadow-[0_0_30px_rgba(239,68,68,0.6)]" 
              />
            ) : (
              <motion.div 
                animate={{ 
                  y: [0, -15, 0],
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut" 
                }}
                className="w-48 h-48 sm:w-64 sm:h-64 bg-neutral-900 rounded-full flex items-center justify-center text-5xl sm:text-7xl font-black text-red-500 relative z-10 border-4 border-red-900 shadow-[0_0_40px_rgba(239,68,68,0.4)]"
              >
                V RP
              </motion.div>
            )}
          </div>
          
          <div className="max-w-2xl mx-auto bg-neutral-900/50 border border-red-900/30 p-8 sm:p-12 rounded-3xl backdrop-blur-sm relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
             
             <h1 className="text-4xl sm:text-6xl font-black text-red-500 mb-8 tracking-wide drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">
               سيرفر Vision RP
             </h1>
             
             <p className="text-red-400 text-lg sm:text-2xl leading-relaxed whitespace-pre-wrap font-bold">
               {settings?.visionRpFeatures || 'أفضل سيرفر للحياة الواقعية. مجتمع محترم، إدارة قوية، ومميزات حصرية بانتظارك!'}
             </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl justify-center">
          <motion.a 
            href={settings?.visionRpDiscord || '#'} 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 flex items-center justify-center gap-4 bg-red-600 hover:bg-red-500 text-white font-bold py-5 rounded-2xl transition-all shadow-[0_0_30px_rgba(239,68,68,0.4)] text-xl border border-red-400/50"
          >
            <MessageSquare size={28} />
            سيرفر الديسكورد
          </motion.a>
          
          {settings?.visionWebsiteLink && (
            <motion.a 
              href={settings?.visionWebsiteLink} 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 flex items-center justify-center gap-4 bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-5 rounded-2xl transition-all text-xl border border-neutral-700"
            >
              <Globe size={28} />
              موقع Vision
            </motion.a>
          )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
