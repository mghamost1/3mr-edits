const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  /<div  className="fixed inset-0 z-\[100\] flex flex-col items-center justify-center bg-neutral-950 transition-opacity duration-500 ease-out cursor-pointer">/,
  '<div onClick={handleEnter} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-neutral-950 transition-opacity duration-500 ease-out cursor-pointer">'
);

code = code.replace(
  /className="cursor-pointer group flex flex-col items-center justify-center text-center px-4"\s*onClick=\{handleEnter\}/,
  'className="cursor-pointer group flex flex-col items-center justify-center text-center px-4"'
);

fs.writeFileSync('src/App.tsx', code);
