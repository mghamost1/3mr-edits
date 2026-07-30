const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldAudioHook = `  const [isPlaying, setIsPlaying] = useState(false);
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
  }, [settings?.bgMusicUrl, hasInteracted]);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };`;

const newAudioHook = `  const [isMuted, setIsMuted] = useState(true);
  const audioRef = React.useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Attempt autoplay muted (allowed by all browsers)
    const playAudio = async () => {
      if (audioRef.current && settings?.bgMusicUrl) {
        audioRef.current.muted = true; // start muted to ensure autoplay
        setIsMuted(true);
        try {
          await audioRef.current.play();
        } catch (error) {
          console.log("Autoplay blocked even when muted");
        }
      }
    };
    
    playAudio();
  }, [settings?.bgMusicUrl]);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.muted = false;
        // Make sure it's playing just in case
        audioRef.current.play().catch(e => console.log(e));
        setIsMuted(false);
      } else {
        audioRef.current.muted = true;
        setIsMuted(true);
      }
    }
  };`;

code = code.replace(oldAudioHook, newAudioHook);

const oldAudioElem = `<audio ref={audioRef} src={settings.bgMusicUrl} loop autoPlay playsInline />
          <button 
            onClick={toggleAudio}
            className="absolute bottom-8 right-8 z-50 bg-neutral-900/80 border border-neutral-700 p-3 rounded-full text-white hover:bg-neutral-800 transition-colors shadow-xl shadow-black/50 backdrop-blur-md"
          >
            {isPlaying ? <Volume2 size={24} className="text-red-500" /> : <VolumeX size={24} className="text-neutral-500" />}
          </button>`;

const newAudioElem = `<audio ref={audioRef} src={settings.bgMusicUrl} loop autoPlay muted playsInline />
          <button 
            onClick={toggleAudio}
            className="absolute bottom-8 right-8 z-50 bg-neutral-900/80 border border-neutral-700 p-3 rounded-full text-white hover:bg-neutral-800 transition-colors shadow-xl shadow-black/50 backdrop-blur-md"
          >
            {!isMuted ? <Volume2 size={24} className="text-red-500" /> : <VolumeX size={24} className="text-neutral-500" />}
          </button>`;

code = code.replace(oldAudioElem, newAudioElem);

fs.writeFileSync('src/App.tsx', code);
