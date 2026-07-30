const fs = require('fs');
let code = fs.readFileSync('src/pages/SupportPage.tsx', 'utf-8');

const oldBg = `<div className="absolute inset-0 z-0">
         {heroBg ? (
           isVideoBg ? (
             <video src={heroBg} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-30" />
           ) : (
             <img src={heroBg} alt="Background" className="w-full h-full object-cover opacity-30" />
           )
         ) : (
           <div className="absolute inset-0 bg-neutral-950"></div>
         )}
         <div className="absolute inset-0 bg-neutral-950/70 backdrop-blur-md"></div>
      </div>`;

const newBg = `<div className="absolute inset-0 z-0">
         {heroBg ? (
           isVideoBg ? (
             <video src={heroBg} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-50" />
           ) : (
             <img src={heroBg} alt="Background" className="w-full h-full object-cover opacity-50" />
           )
         ) : (
           <div className="absolute inset-0 bg-neutral-950"></div>
         )}
         <div className="absolute inset-0 bg-neutral-950/50 backdrop-blur-[2px]"></div>
      </div>`;

code = code.replace(oldBg, newBg);
fs.writeFileSync('src/pages/SupportPage.tsx', code);
