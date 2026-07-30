const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const uploadCode = `
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-1">موسيقى خلفية الموقع (حجم صغير MP3/WAV)</label>
                      <input 
                        type="file" 
                        accept="audio/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          
                          if (file.size > 2 * 1024 * 1024) { // 2MB limit
                            alert('حجم الملف كبير جداً. أقصى حجم هو 2 ميجابايت عشان الموقع يفضل سريع.');
                            return;
                          }

                          const reader = new FileReader();
                          reader.onload = (event) => {
                            setFormSettings({...formSettings, siteAudio: event.target?.result as string});
                          };
                          reader.readAsDataURL(file);
                        }}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition"
                      />
                      {formSettings.siteAudio && (
                        <div className="mt-2 text-xs text-red-500">تم تحديد الموسيقى بنجاح</div>
                      )}
                      {formSettings.siteAudio && (
                         <div className="mt-2">
                           <audio src={formSettings.siteAudio} controls className="w-full h-10" />
                           <button type="button" onClick={() => setFormSettings({...formSettings, siteAudio: undefined})} className="mt-2 text-xs text-red-500 hover:text-red-400">إزالة الموسيقى</button>
                         </div>
                      )}
                    </div>
`;

code = code.replace(
  /\{\s*formSettings\.adminLogo && \([\s\S]*?<\/div>\s*\)\}\s*<\/div>/,
  match => match + "\n" + uploadCode
);

fs.writeFileSync('src/AdminDashboard.tsx', code);
