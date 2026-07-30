const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  '<audio ref={audioRef} src={audioUrl} loop className="hidden" />',
  '<audio ref={audioRef} src={audioUrl} loop preload="auto" className="hidden" />'
);

const oldHandleEnter = `  const handleEnter = () => {
    setEntered(true);
    setIsPlaying(true);
    if (!isYoutube && audioRef.current && audioUrl) {
      audioRef.current.play().catch(console.error);
    }
  };`;

const newHandleEnter = `  const handleEnter = () => {
    setEntered(true);
    setIsPlaying(true);
    if (!isYoutube && audioRef.current && audioUrl) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.error("Audio play error:", error);
          // Try loading and playing again for mobile
          if (audioRef.current) {
             audioRef.current.load();
             audioRef.current.play().catch(e => console.error("Retry failed:", e));
          }
        });
      }
    }
  };`;

code = code.replace(oldHandleEnter, newHandleEnter);

fs.writeFileSync('src/App.tsx', code);
