const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const socialLinks = `
            <motion.div
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.7 }}
               className="mt-8 flex items-center justify-center gap-6"
               onClick={(e) => e.stopPropagation()}
            >
               {settings?.tiktokLink && (
                  <a href={settings.tiktokLink} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-red-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
                  </a>
               )}
               {settings?.youtubeLink && (
                  <a href={settings.youtubeLink} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-red-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><path d="m10 15 5-3-5-3z"></path></svg>
                  </a>
               )}
               {settings?.facebookLink && (
                  <a href={settings.facebookLink} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-red-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                  </a>
               )}
            </motion.div>
`;

code = code.replace(
  /<motion\.div\s*initial=\{\{ opacity: 0, y: 10 \}\}\s*animate=\{\{ opacity: 1, y: 0 \}\}\s*transition=\{\{ delay: 0\.5 \}\}\s*className="text-red-500 font-bold tracking-widest text-lg md:text-xl uppercase"\s*>\s*انقر للدخول\s*<\/motion\.div>/,
  match => match + "\n" + socialLinks
);

fs.writeFileSync('src/App.tsx', code);
