const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Add import
code = code.replace(
  "import SupportPage from './pages/SupportPage';",
  "import SupportPage from './pages/SupportPage';\nimport DesignerApplicationPage from './pages/DesignerApplicationPage';"
);

// Add route
code = code.replace(
  '<Route path="/support" element={<SupportPage />} />',
  '<Route path="/support" element={<SupportPage />} />\n        <Route path="/apply" element={<DesignerApplicationPage />} />'
);

// Remove JoinModal
const joinModalRegex = /function JoinModal\([\s\S]*?\}\s*function Hero/m;
code = code.replace(joinModalRegex, 'function Hero');

fs.writeFileSync('src/App.tsx', code);
