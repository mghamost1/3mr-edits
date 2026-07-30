const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Remove SupportSection definition
code = code.replace(/function SupportSection[\s\S]*?\}\n\nfunction AmrAccounts/m, 'function AmrAccounts');

// 2. Remove AmrAccounts definition
code = code.replace(/function AmrAccounts[\s\S]*?\}\n\nfunction Footer/m, 'function Footer');

// 3. Remove from LandingPage
code = code.replace(/<SupportSection settings=\{settings\} \/>\s*<AmrAccounts settings=\{settings\} \/>/, '');

// 4. Update NavbarMenu
const oldNavbarMenu = `function NavbarMenu({ settings }: { settings?: any }) {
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
            <Link to="/support" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800 text-right transition-colors border-b border-neutral-800/50 flex items-center gap-2">
              <MessageSquare size={16} /> الدعم الفني
            </Link>
            <Link to="/socials" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800 text-right transition-colors border-b border-neutral-800/50 flex items-center gap-2">
              <Instagram size={16} /> حسابات السوشيال ميديا
            </Link>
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

// 5. Update Navbar Links for md screens
const oldNavbarLinks = `<div className="hidden md:block">
            <div className="ms-10 flex items-baseline space-x-4 space-x-reverse">
              <a href="#hero" className="hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">الرئيسية</a>
              <a href="#top-designers" className="hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">أحسن المصممين</a>
              <a href="#support" className="hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">الدعم الفني</a>
              <a href="#amr-accounts" className="hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">حسابات عمر</a>
            </div>
          </div>`;

const newNavbarLinks = `<div className="hidden md:block">
            <div className="ms-10 flex items-baseline space-x-4 space-x-reverse">
              <a href="#hero" className="hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">الرئيسية</a>
              <a href="#top-designers" className="hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">أحسن المصممين</a>
              <Link to="/support" className="hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">الدعم الفني</Link>
              <Link to="/socials" className="hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">حسابات عمر</Link>
            </div>
          </div>`;

code = code.replace(oldNavbarLinks, newNavbarLinks);

// 6. Add imports for new pages
if (!code.includes('import SocialAccountsPage')) {
   code = code.replace("import VisionRpPage from './pages/VisionRpPage';", "import VisionRpPage from './pages/VisionRpPage';\nimport SocialAccountsPage from './pages/SocialAccountsPage';\nimport SupportPage from './pages/SupportPage';");
}

// 7. Add Routes
if (!code.includes('path="/socials"')) {
   code = code.replace('<Route path="/vision" element={<VisionRpPage />} />', '<Route path="/vision" element={<VisionRpPage />} />\n        <Route path="/socials" element={<SocialAccountsPage />} />\n        <Route path="/support" element={<SupportPage />} />');
}

fs.writeFileSync('src/App.tsx', code);
