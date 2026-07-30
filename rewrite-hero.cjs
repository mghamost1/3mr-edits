const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const lines = code.split('\n');

let startIndex = lines.findIndex(l => l.startsWith('function Hero('));
let endIndex = lines.findIndex(l => l.startsWith('function TopDesigners() {'));

const newHero = `function Hero({ heroBackground, mainHashtag, settings }: { heroBackground?: string, mainHashtag?: string, settings?: any }) {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
         {heroBackground ? (
           <img src={heroBackground} alt="Background" className="w-full h-full object-cover opacity-20" />
         ) : (
           <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 to-neutral-950"></div>
         )}
         <div className="absolute inset-0 bg-neutral-950/80 backdrop-blur-[2px]"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial="hidden" animate="visible" variants={fadeIn} className="inline-block mb-4">
          <span className="px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-bold tracking-wider">
            المجتمع الرسمي
          </span>
        </motion.div>

        <motion.h1 variants={fadeIn} initial="hidden" animate="visible" className="text-5xl md:text-8xl font-extrabold tracking-tighter mb-6 leading-[1.1]">
          <span className="bg-gradient-to-r from-red-500 via-red-500 to-red-500 bg-clip-text text-transparent">
            3mr5rtoum
          </span>
        </motion.h1>
        
        <motion.p variants={fadeIn} initial="hidden" animate="visible" className="text-xl md:text-2xl text-neutral-400 mb-12 leading-relaxed max-w-2xl mx-auto">
          انضم لأقوى مجتمع مصممين. بنصنع الإبداع، بنطور مهاراتنا، وبنشارك في مشاريع قوية. مكانك هنا لو عندك الشغف والطموح.
        </motion.p>
        
        <motion.div variants={fadeIn} initial="hidden" animate="visible" className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/apply"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-red-600 to-red-600 text-white font-bold text-xl hover:scale-105 transition-transform flex items-center justify-center gap-3 shadow-xl shadow-red-900/20"
            >
              طلب انضمام
              <Zap size={24} className="fill-white/20" />
            </Link>
        </motion.div>

        <motion.div variants={fadeIn} initial="hidden" animate="visible" className="mt-16 flex items-center justify-center gap-6">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-black text-white">50K+</span>
            <span className="text-neutral-500 text-sm mt-1">متابع</span>
          </div>
          <div className="w-px h-12 bg-neutral-800"></div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-black text-white">500+</span>
            <span className="text-neutral-500 text-sm mt-1">فيديو مبدع</span>
          </div>
          <div className="w-px h-12 bg-neutral-800"></div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-black text-white text-red-500">
              {mainHashtag ? mainHashtag : "#تصاميم_تيك_توك"}
            </span>
            <span className="text-neutral-500 text-sm mt-1">الهاشتاج الرسمي</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
`;

lines.splice(startIndex, endIndex - startIndex - 1, newHero);

// Add missing import for Link in App.tsx if it doesn't exist at the top.
let modifiedCode = lines.join('\n');
if(!modifiedCode.includes("import { Link")) {
  modifiedCode = modifiedCode.replace("import { Routes, Route", "import { Link, Routes, Route");
}

fs.writeFileSync('src/App.tsx', modifiedCode);
