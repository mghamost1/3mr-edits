const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  '<audio ref={audioRef} src={audioUrl} loop preload="auto" playsInline crossOrigin="anonymous" className="hidden" />',
  '<audio ref={audioRef} src={audioUrl} loop preload="auto" playsInline className="hidden" />'
);

fs.writeFileSync('src/App.tsx', code);
