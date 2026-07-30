const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  '<img src={post.thumbnailUrl} alt={post.designerName} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" />',
  '<img src={post.thumbnailUrl} referrerPolicy="no-referrer" alt={post.designerName} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" />'
);

fs.writeFileSync('src/App.tsx', code);
