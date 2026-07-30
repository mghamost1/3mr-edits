const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const introOverlayCode = `
function IntroOverlay({ settings, onEnter }: { settings: any, onEnter: () => void }) {
  const [isVisible, setIsVisible] = React.useState(true);
  const audioRef = React.useRef<HTMLAudioElement>(null);

  const handleEnter = () => {
    if (audioRef.current && settings?.siteAudio) {
      audioRef.current.play().catch(console.error);
    }
    setIsVisible(false);
    setTimeout(onEnter, 500); // Wait for transition
  };

  if (!isVisible) return (
     settings?.siteAudio ? <audio ref={audioRef} src={settings.siteAudio} loop className="hidden" /> : null
  );

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-neutral-950 transition-opacity duration-500 ease-out">
      {settings?.siteAudio && <audio ref={audioRef} src={settings.siteAudio} loop className="hidden" />}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="cursor-pointer group flex flex-col items-center justify-center text-center px-4"
        onClick={handleEnter}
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
      </motion.div>
    </div>
  );
}
`;

code = code.replace(
  /function SiteAudioPlayer\(\{ audioUrl \}: \{ audioUrl\?: string \}\) \{[\s\S]*?return \(\s*<>\s*<audio ref=\{audioRef\} src=\{audioUrl\} loop className="hidden" \/>[\s\S]*?<\/button>\s*\)\}\s*<\/>\s*\);\s*\}/,
  introOverlayCode
);

code = code.replace(
  /const \{ settings \} = useSettings\(\);\n  \n  useEffect\(\(\) => \{/,
  "const { settings } = useSettings();\n  const [entered, setEntered] = React.useState(false);\n  \n  useEffect(() => {"
);

code = code.replace(
  /<SiteAudioPlayer audioUrl=\{settings\.siteAudio\} \/>/,
  "{!entered ? (\n        <IntroOverlay settings={settings} onEnter={() => setEntered(true)} />\n      ) : (\n        <audio src={settings.siteAudio} autoPlay loop className=\"hidden\" />\n      )}"
);

fs.writeFileSync('src/App.tsx', code);
