const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Remove VisionRpModal entirely
code = code.replace(/function VisionRpModal\([\s\S]*?\}\n\nfunction NavbarMenu/m, 'function NavbarMenu');

// 2. Modify NavbarMenu to use Link
const oldNavbarMenu = `function NavbarMenu({ settings }: { settings?: any }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isVisionRpOpen, setIsVisionRpOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors flex items-center justify-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl shadow-black/50 overflow-hidden z-50">
          <div className="py-1 flex flex-col">
            <a href="#support" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800 text-right transition-colors border-b border-neutral-800/50">
              قسم الدعم الفني
            </a>
            <a href="#amr-accounts" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800 text-right transition-colors border-b border-neutral-800/50">
              قسم حسابات السوشيال ميديا
            </a>
            <button onClick={() => { setIsOpen(false); setIsVisionRpOpen(true); }} className="px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-neutral-800 text-right font-bold transition-colors w-full flex items-center gap-2">
               <Zap size={16} /> قسم السيرفر Vision RP
            </button>
          </div>
        </div>
      )}

      <VisionRpModal isOpen={isVisionRpOpen} onClose={() => setIsVisionRpOpen(false)} settings={settings} />
    </div>
  );
}`;

const newNavbarMenu = `function NavbarMenu({ settings }: { settings?: any }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors flex items-center justify-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl shadow-black/50 overflow-hidden z-50">
          <div className="py-1 flex flex-col">
            <a href="#support" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800 text-right transition-colors border-b border-neutral-800/50">
              قسم الدعم الفني
            </a>
            <a href="#amr-accounts" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800 text-right transition-colors border-b border-neutral-800/50">
              قسم حسابات السوشيال ميديا
            </a>
            <Link to="/vision" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-neutral-800 text-right font-bold transition-colors w-full flex items-center gap-2">
               <Zap size={16} /> قسم السيرفر Vision RP
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}`;

code = code.replace(oldNavbarMenu, newNavbarMenu);

// 3. Add import VisionRpPage
if (!code.includes('import VisionRpPage')) {
   code = code.replace("import { Top3Designers } from './components/Top3Designers';", "import { Top3Designers } from './components/Top3Designers';\nimport VisionRpPage from './pages/VisionRpPage';");
}

// 4. Add Route
if (!code.includes('path="/vision"')) {
   code = code.replace('<Route path="/" element={<LandingPage />} />', '<Route path="/" element={<LandingPage />} />\n        <Route path="/vision" element={<VisionRpPage />} />');
}

fs.writeFileSync('src/App.tsx', code);
