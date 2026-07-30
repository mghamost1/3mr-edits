const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Need to make sure Link is imported in App.tsx if it isn't, but it's used in BrowserRouter.
// Wait, Link is imported in App.tsx: import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// Let's check imports in App.tsx
if (!code.includes('import { Link }')) {
  code = code.replace("import { BrowserRouter, Routes, Route } from 'react-router-dom';", "import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';");
}
fs.writeFileSync('src/App.tsx', code);
