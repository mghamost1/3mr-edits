const fs = require('fs');
let code = fs.readFileSync('src/components/Top3Designers.tsx', 'utf-8');

code = code.replace(
  '<img src={designer.imageUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${designer.name}&backgroundColor=059669,0d9488`} alt={designer.name} className="w-full h-full object-cover" />',
  '<img referrerPolicy="no-referrer" src={designer.imageUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${designer.name}&backgroundColor=059669,0d9488`} alt={designer.name} className="w-full h-full object-cover" />'
);

fs.writeFileSync('src/components/Top3Designers.tsx', code);
