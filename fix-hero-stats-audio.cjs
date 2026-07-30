const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldHeroStats = `<motion.div variants={fadeIn} initial="hidden" animate="visible" className="mt-16 flex items-center justify-center gap-6">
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
        </motion.div>`;

const newHeroStats = `<motion.div variants={fadeIn} initial="hidden" animate="visible" className="mt-12 sm:mt-16 flex items-center justify-center gap-3 sm:gap-6">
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

code = code.replace(oldHeroStats, newHeroStats);

const oldAudio = `const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement>(null);`;

const newAudio = `const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    // Attempt autoplay
    const playAudio = async () => {
      if (audioRef.current && settings?.bgMusicUrl) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.log("Autoplay blocked, waiting for user interaction");
          setIsPlaying(false);
        }
      }
    };
    
    // Some browsers require interaction, so we listen to first click/touch
    const onInteract = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        if (!isPlaying) {
          playAudio();
        }
      }
    };
    
    window.addEventListener('click', onInteract);
    window.addEventListener('touchstart', onInteract);
    
    playAudio(); // try initially
    
    return () => {
      window.removeEventListener('click', onInteract);
      window.removeEventListener('touchstart', onInteract);
    };
  }, [settings?.bgMusicUrl, hasInteracted]);`;

code = code.replace(oldAudio, newAudio);

code = code.replace(
  '<audio ref={audioRef} src={settings.bgMusicUrl} loop />',
  '<audio ref={audioRef} src={settings.bgMusicUrl} loop autoPlay playsInline />'
);

fs.writeFileSync('src/App.tsx', code);
