const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldHeroBg = `{heroBackground ? (
           heroBackground.toLowerCase().endsWith('.mp4') || heroBackground.toLowerCase().endsWith('.webm') ? (
             <video src={heroBackground} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-20" />
           ) : (
             <img src={heroBackground} alt="Background" className="w-full h-full object-cover opacity-20" />
           )
         ) : (
           <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 to-neutral-950"></div>
         )}
         <div className="absolute inset-0 bg-neutral-950/80 backdrop-blur-[2px]"></div>`;

const newHeroBg = `{heroBackground ? (
           heroBackground.toLowerCase().endsWith('.mp4') || heroBackground.toLowerCase().endsWith('.webm') ? (
             <video src={heroBackground} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-50" />
           ) : (
             <img src={heroBackground} alt="Background" className="w-full h-full object-cover opacity-50" />
           )
         ) : (
           <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 to-neutral-950"></div>
         )}
         <div className="absolute inset-0 bg-neutral-950/50 backdrop-blur-[2px]"></div>`;

code = code.replace(oldHeroBg, newHeroBg);
fs.writeFileSync('src/App.tsx', code);
