const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

code = code.replace(
  /const fileName = \\`\\\${fieldName}_\\\${Date.now\(\)}\.\\\${fileExt}\\`;/,
  'const fileName = `${fieldName}_${Date.now()}.${fileExt}`;'
);
code = code.replace(
  /const storageRef = ref\(storage, \\`settings\/\\\${fileName}\\`\);/,
  'const storageRef = ref(storage, `settings/${fileName}`);'
);

fs.writeFileSync('src/AdminDashboard.tsx', code);
