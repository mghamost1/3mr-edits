const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  '<audio ref={audioRef} src={audioUrl} loop preload="auto" className="hidden" />',
  '<audio ref={audioRef} src={audioUrl} loop preload="auto" playsInline crossOrigin="anonymous" className="hidden" />'
);

code = code.replace(
  '<div onClick={handleEnter} className="fixed inset-0',
  '<div onClick={handleEnter} onTouchEnd={handleEnter} className="fixed inset-0'
);

fs.writeFileSync('src/App.tsx', code);
