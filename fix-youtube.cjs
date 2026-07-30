const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const newIntroOverlay = `
function IntroOverlay({ settings }: { settings: any }) {
  const [entered, setEntered] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const iframeRef = React.useRef<HTMLIFrameElement>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);

  const audioUrl = settings?.siteAudio;
  const isYoutube = audioUrl && (audioUrl.includes('youtube.com') || audioUrl.includes('youtu.be'));
  
  const getYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\\/|v\\/|u\\/\\w\\/|embed\\/|watch\\?v=|\\&v=)([^#\\&\\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };
  
  const ytId = isYoutube ? getYoutubeId(audioUrl) : null;

  const handleEnter = () => {
    setEntered(true);
    setIsPlaying(true);
    if (!isYoutube && audioRef.current && audioUrl) {
      audioRef.current.play().catch(console.error);
    }
  };

  const togglePlay = () => {
    if (isYoutube && iframeRef.current?.contentWindow) {
      if (isPlaying) {
        iframeRef.current.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
      } else {
        iframeRef.current.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
      }
      setIsPlaying(!isPlaying);
    } else if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <>
      {!isYoutube && audioUrl && <audio ref={audioRef} src={audioUrl} loop className="hidden" />}
      {isYoutube && entered && (
        <iframe
          ref={iframeRef}
          src={\`https://www.youtube.com/embed/\${ytId}?autoplay=1&loop=1&playlist=\${ytId}&enablejsapi=1\`}
          allow="autoplay"
          className="hidden"
        />
      )}
      
      {!entered && (
        <div onClick={handleEnter} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-neutral-950 transition-opacity duration-500 ease-out cursor-pointer">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="cursor-pointer group flex flex-col items-center justify-center text-center px-4"
          >
            <motion.div
               animate={{ scale: [1, 1.05, 1] }}
               transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
               className="relative mb-8"
            >
              {settings?.adminLogo ? (
                <img 
                  src={settings.adminLogo} 
                  alt="Enter Site" 
                  className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-[0_0_30px_rgba(239,68,68,0.4)] group-hover:drop-shadow-[0_0_50px_rgba(239,68,68,0.7)] transition-all duration-300"
                />
              ) : (
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-tr from-red-600 to-red-500 flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.4)] group-hover:shadow-[0_0_50px_rgba(239,68,68,0.7)] transition-all duration-300">
                  <PenTool size={80} className="text-white" />
                </div>
              )}
            </motion.div>
            
            <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 }}
               className="text-red-500 font-bold tracking-widest text-lg md:text-xl uppercase"
            >
              انقر للدخول
            </motion.div>

            <motion.div
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.7 }}
               className="mt-8 flex items-center justify-center gap-6"
               onClick={(e) => e.stopPropagation()}
            >
               {settings?.tiktokLink && (
                  <a href={settings.tiktokLink} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-red-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
                  </a>
               )}
               {settings?.youtubeLink && (
                  <a href={settings.youtubeLink} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-red-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><path d="m10 15 5-3-5-3z"></path></svg>
                  </a>
               )}
               {settings?.facebookLink && (
                  <a href={settings.facebookLink} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-red-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                  </a>
               )}
            </motion.div>
          </motion.div>
        </div>
      )}

      {entered && audioUrl && (
        <button
          onClick={togglePlay}
          className="fixed bottom-4 left-4 z-[90] bg-neutral-900 border border-neutral-800 text-neutral-400 p-3 rounded-full hover:text-white transition-colors shadow-xl"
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
  /function IntroOverlay\(\{ settings \}: \{ settings: any \}\) \{[\s\S]*?\}\n\n\s*function Navbar/g,
  newIntroOverlay + "\n\nfunction Navbar"
);

fs.writeFileSync('src/App.tsx', code);
