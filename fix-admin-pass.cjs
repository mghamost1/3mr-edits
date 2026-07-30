const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');
code = code.replace("if (loginEmail === 'mohamed55tin@gmail.com' && loginPassword === 'admin123')", "if (loginEmail === 'mohamed55tin@gmail.com' && loginPassword === 'admin12345')");
fs.writeFileSync('src/AdminDashboard.tsx', code);
