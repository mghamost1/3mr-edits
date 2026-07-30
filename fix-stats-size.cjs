const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldStats = `<motion.div variants={fadeIn} initial="hidden" animate="visible" className="mt-12 sm:mt-16 flex items-center justify-center gap-3 sm:gap-6">
          <div className="flex flex-col items-center">
            <span className="text-lg sm:text-3xl font-black text-white">50K+</span>
            <span className="text-neutral-500 text-xs sm:text-sm mt-1">متابع</span>
          </div>
          <div className="w-px h-8 sm:h-12 bg-neutral-800"></div>
          <div className="flex flex-col items-center">
            <span className="text-lg sm:text-3xl font-black text-white">500+</span>
            <span className="text-neutral-500 text-xs sm:text-sm mt-1">فيديو</span>
          </div>
          <div className="w-px h-8 sm:h-12 bg-neutral-800"></div>
          <div className="flex flex-col items-center max-w-[120px] sm:max-w-none">
            <span className="text-base sm:text-3xl font-black text-white text-red-500 truncate w-full text-center">
              {mainHashtag ? mainHashtag : "#تصاميم_تيك_توك"}
            </span>
            <span className="text-neutral-500 text-xs sm:text-sm mt-1 truncate">الهاشتاج الرسمي</span>
          </div>
        </motion.div>`;

const newStats = `<motion.div variants={fadeIn} initial="hidden" animate="visible" className="mt-10 sm:mt-16 flex items-center justify-center gap-2 sm:gap-6 scale-90 sm:scale-100">
          <div className="flex flex-col items-center">
            <span className="text-base sm:text-3xl font-black text-white">50K+</span>
            <span className="text-neutral-500 text-[10px] sm:text-sm mt-1">متابع</span>
          </div>
          <div className="w-px h-6 sm:h-12 bg-neutral-800"></div>
          <div className="flex flex-col items-center">
            <span className="text-base sm:text-3xl font-black text-white">500+</span>
            <span className="text-neutral-500 text-[10px] sm:text-sm mt-1">فيديو</span>
          </div>
          <div className="w-px h-6 sm:h-12 bg-neutral-800"></div>
          <div className="flex flex-col items-center max-w-[100px] sm:max-w-none">
            <span className="text-sm sm:text-3xl font-black text-white text-red-500 truncate w-full text-center">
              {mainHashtag ? mainHashtag : "#تصاميم_تيك_توك"}
            </span>
            <span className="text-neutral-500 text-[10px] sm:text-sm mt-1 truncate">الهاشتاج الرسمي</span>
          </div>
        </motion.div>`;

code = code.replace(oldStats, newStats);
fs.writeFileSync('src/App.tsx', code);
