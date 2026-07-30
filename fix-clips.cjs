const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(/<KickClipsGallery \/>/g, '');

const startIndex = code.indexOf('function KickClipsGallery() {');
if (startIndex !== -1) {
  let endIndex = code.indexOf('\nfunction ', startIndex);
  if (endIndex === -1) {
     endIndex = code.indexOf('\nexport default function', startIndex);
  }
  if (endIndex !== -1) {
    code = code.substring(0, startIndex) + code.substring(endIndex);
  }
}

fs.writeFileSync('src/App.tsx', code);
