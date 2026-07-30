const fs = require('fs');
let code = fs.readFileSync('src/pages/SupportPage.tsx', 'utf-8');

const oldHeroBg = `{heroBg ? (
           isVideoBg ? (
             <video src={heroBg} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-50" />
           ) : (
             <img src={heroBg} alt="Background" className="w-full h-full object-cover opacity-50" />
           )
         ) : (
           <div className="absolute inset-0 bg-neutral-950"></div>
         )}
         <div className="absolute inset-0 bg-neutral-950/50 backdrop-blur-[2px]"></div>`;

const newHeroBg = `{heroBg ? (
           isVideoBg ? (
             <video src={heroBg} autoPlay loop muted playsInline className="w-full h-full object-cover" />
           ) : (
             <img src={heroBg} alt="Background" className="w-full h-full object-cover" />
           )
         ) : (
           <div className="absolute inset-0 bg-neutral-950"></div>
         )}
         <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>`;

code = code.replace(oldHeroBg, newHeroBg);
fs.writeFileSync('src/pages/SupportPage.tsx', code);
