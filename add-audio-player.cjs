const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const audioPlayerCode = `
function SiteAudioPlayer({ audioUrl }: { audioUrl?: string }) {
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [hasInteracted, setHasInteracted] = React.useState(false);

  React.useEffect(() => {
    if (!audioUrl || !audioRef.current) return;
    
    // We try to play automatically, but it might fail without interaction
    const tryPlay = async () => {
      try {
        await audioRef.current?.play();
        setIsPlaying(true);
        setHasInteracted(true);
      } catch (err) {
        // Autoplay prevented. We wait for interaction.
      }
    };
    
    tryPlay();
    
    const handleInteract = () => {
       if (!hasInteracted && audioRef.current) {
          audioRef.current.play().then(() => {
            setIsPlaying(true);
            setHasInteracted(true);
          }).catch(console.error);
       }
    };
    
    document.addEventListener('click', handleInteract);
    document.addEventListener('keydown', handleInteract);
    
    return () => {
      document.removeEventListener('click', handleInteract);
      document.removeEventListener('keydown', handleInteract);
    };
  }, [audioUrl, hasInteracted]);

  if (!audioUrl) return null;

  return (
    <>
       <audio ref={audioRef} src={audioUrl} loop className="hidden" />
       {hasInteracted && (
          <button
            onClick={() => {
              if (audioRef.current) {
                 if (isPlaying) {
                    audioRef.current.pause();
                 } else {
                    audioRef.current.play();
                 }
                 setIsPlaying(!isPlaying);
              }
            }}
            className="fixed bottom-4 left-4 z-50 bg-neutral-900 border border-neutral-800 text-neutral-400 p-3 rounded-full hover:text-white transition-colors shadow-xl"
            title={isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}
          >
             {isPlaying ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
             ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
             )}
          </button>
       )}
    </>
  );
}

`;

code = code.replace(
  /function Navbar\(\{ settings \}: \{ settings\?: any \}\) \{/,
  audioPlayerCode + "function Navbar({ settings }: { settings?: any }) {"
);

code = code.replace(
  /<Navbar settings=\{settings\} \/>/,
  `<SiteAudioPlayer audioUrl={settings.siteAudio} />\n      <Navbar settings={settings} />`
);

fs.writeFileSync('src/App.tsx', code);
