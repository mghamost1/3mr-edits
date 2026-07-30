const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  /<div className="fixed inset-0 z-\[100\] flex flex-col items-center justify-center bg-neutral-950 transition-opacity duration-500 ease-out">/,
  '<div onClick={handleEnter} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-neutral-950 transition-opacity duration-500 ease-out cursor-pointer">'
);

code = code.replace(
  /onClick=\{handleEnter\}/, // We only want to remove it from motion.div, wait, there's only one?
  ""
);

fs.writeFileSync('src/App.tsx', code);
