const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const heroRegex = /function Hero\(\{ heroBackground, mainHashtag, settings \}: \{ heroBackground\?: string, mainHashtag\?: string, settings\?: any \}\) \{[\s\S]*?function Top3Designers/m;

const oldHero = code.match(heroRegex)[0];

const newHero = `function Hero({ heroBackground, mainHashtag, settings }: { heroBackground?: string, mainHashtag?: string, settings?: any }) {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <>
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
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-red-600 to-red-600 text-white font-bold text-xl hover:scale-105 transition-transform flex items-center justify-center gap-3 shadow-xl shadow-emerald-900/20"
              >
                طلب انضمام
                <Zap size={24} className="fill-white/20" />
              </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

function Top3Designers`;

code = code.replace(oldHero, newHero);

fs.writeFileSync('src/App.tsx', code);
