const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  'className="px-8 py-4 rounded-xl bg-gradient-to-r from-red-600 to-red-600 text-white font-bold text-xl hover:scale-105 transition-transform flex items-center justify-center gap-3 shadow-xl shadow-red-900/20"',
  'className="px-6 py-3 rounded-xl bg-red-600 text-white font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-lg shadow-red-900/20 w-full sm:w-auto max-w-[280px] mx-auto"'
);

fs.writeFileSync('src/App.tsx', code);
