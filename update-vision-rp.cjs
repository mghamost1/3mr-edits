const fs = require('fs');
let code = fs.readFileSync('src/pages/VisionRpPage.tsx', 'utf-8');

code = code.replace(
  "import { ArrowRight, MessageSquare } from 'lucide-react';",
  "import { ArrowRight, MessageSquare, Globe } from 'lucide-react';"
);

const newButtons = `<div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl justify-center">
          <motion.a 
            href={settings?.visionRpDiscord || '#'} 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 flex items-center justify-center gap-4 bg-red-600 hover:bg-red-500 text-white font-bold py-5 rounded-2xl transition-all shadow-[0_0_30px_rgba(239,68,68,0.4)] text-xl border border-red-400/50"
          >
            <MessageSquare size={28} />
            سيرفر الديسكورد
          </motion.a>
          
          {settings?.visionWebsiteLink && (
            <motion.a 
              href={settings?.visionWebsiteLink} 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 flex items-center justify-center gap-4 bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-5 rounded-2xl transition-all text-xl border border-neutral-700"
            >
              <Globe size={28} />
              موقع Vision
            </motion.a>
          )}
          </div>`;

code = code.replace(
  /<motion\.a[\s\S]*?انقر للدخول للديسكورد[\s\S]*?<\/motion\.a>/,
  newButtons
);

fs.writeFileSync('src/pages/VisionRpPage.tsx', code);
