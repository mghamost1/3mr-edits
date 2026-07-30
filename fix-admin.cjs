const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

code = code.replace(
  /\{\s*formSettings\.siteAudio && \(\s*<div className="mt-2">\s*<audio src=\{formSettings\.siteAudio\} controls className="w-full h-10" \/>\s*<button type="button" onClick=\{[\s\S]*?\} className="mt-2 text-xs text-red-500 hover:text-red-400">إزالة الموسيقى<\/button>\s*<\/div>\s*\)\}\s*<\/div>\s*\)\}\s*<\/div>\s*<\/div>/,
  `{formSettings.siteAudio && (
                         <div className="mt-2">
                           <audio src={formSettings.siteAudio} controls className="w-full h-10" />
                           <button type="button" onClick={() => setFormSettings({...formSettings, siteAudio: undefined})} className="mt-2 text-xs text-red-500 hover:text-red-400">إزالة الموسيقى</button>
                         </div>
                      )}
                    </div>`
);
fs.writeFileSync('src/AdminDashboard.tsx', code);
