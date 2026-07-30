const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldHero = `function Hero({ heroBackground, mainHashtag, settings }: { heroBackground?: string, mainHashtag?: string, settings?: any }) {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (`;

const newHero = `function Hero({ heroBackground, mainHashtag, settings }: { heroBackground?: string, mainHashtag?: string, settings?: any }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement>(null);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (`;

code = code.replace(oldHero, newHero);

const oldHeroEnd = `<div className="absolute inset-0 bg-neutral-950/80 backdrop-blur-[2px]"></div>
      </div>`;

const newHeroEnd = `<div className="absolute inset-0 bg-neutral-950/80 backdrop-blur-[2px]"></div>
      </div>
      
      {settings?.bgMusicUrl && (
        <>
          <audio ref={audioRef} src={settings.bgMusicUrl} loop />
          <button 
            onClick={toggleAudio}
            className="absolute bottom-8 right-8 z-50 bg-neutral-900/80 border border-neutral-700 p-3 rounded-full text-white hover:bg-neutral-800 transition-colors shadow-xl shadow-black/50 backdrop-blur-md"
          >
            {isPlaying ? <Volume2 size={24} className="text-red-500" /> : <VolumeX size={24} className="text-neutral-500" />}
          </button>
        </>
      )}`;

code = code.replace(oldHeroEnd, newHeroEnd);

fs.writeFileSync('src/App.tsx', code);
