import React from 'react';
import { motion } from 'motion/react';
import { useSettings } from '../hooks/useSettings';
import { Link } from 'react-router-dom';
import { ArrowRight, Video, Instagram, Facebook, Youtube, MessageSquare } from 'lucide-react';

export default function SocialAccountsPage() {
  const { settings } = useSettings();

  const accounts = [
    { name: 'تيك توك', icon: <Video size={32} />, url: settings?.tiktokLink || '#', color: 'bg-neutral-900 hover:bg-black', border: 'border-neutral-800' },
    { name: 'انستجرام', icon: <Instagram size={32} />, url: settings?.instagramLink || '#', color: 'bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 hover:opacity-90', border: 'border-pink-500/30' },
    { name: 'فيسبوك', icon: <Facebook size={32} />, url: settings?.facebookLink || '#', color: 'bg-blue-600 hover:bg-blue-700', border: 'border-blue-500/30' },
    { name: 'يوتيوب', icon: <Youtube size={32} />, url: settings?.youtubeLink || '#', color: 'bg-red-600 hover:bg-red-700', border: 'border-red-500/30' },
    { name: 'ديسكورد', icon: <MessageSquare size={32} />, url: settings?.discordLink || '#', color: 'bg-[#5865F2] hover:bg-[#4752C4]', border: 'border-[#5865F2]/30' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sans selection:bg-red-500/30 selection:text-white" dir="rtl">
      {/* Navbar for back button */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-neutral-900">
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
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto min-h-screen flex flex-col items-center justify-center">
        <div className="text-center mb-16 relative w-full">
          <h2 className="text-4xl md:text-6xl font-black text-neutral-100 mb-6 tracking-tight">
            حسابات عمر الرسمية
          </h2>
          <div className="w-24 h-1.5 bg-red-500 mx-auto rounded-full mb-12"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {accounts.map((acc, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => acc.url !== '#' && window.open(acc.url, '_blank')}
                className={`cursor-pointer flex flex-col items-center justify-center gap-4 p-8 rounded-3xl border ${acc.border} ${acc.color} text-white transition-transform hover:-translate-y-2 shadow-2xl`}
              >
                {acc.icon}
                <span className="font-bold text-lg">{acc.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
