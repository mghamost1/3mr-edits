const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

// Update size limit and add URL option
code = code.replace(
  /if \(file\.size > 2 \* 1024 \* 1024\) \{ \/\/ 2MB limit/,
  "if (file.size > 5 * 1024 * 1024) { // 5MB limit"
);

code = code.replace(
  /أقصى حجم هو 2 ميجابايت/,
  "أقصى حجم هو 5 ميجابايت"
);

const newAudioInput = `
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-1">موسيقى خلفية الموقع (رفع ملف MP3)</label>
                      <input 
                        type="file" 
                        accept="audio/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          
                          if (file.size > 1 * 1024 * 1024) { // 1MB limit for base64
                            alert('تنبيه: الملف أكبر من 1 ميجا ممكن يخلي الموقع بطيء جداً أو يفشل في الحفظ. يفضل استخدام "رابط الموسيقى" في الخانة اللي تحت.');
                          }

                          const reader = new FileReader();
                          reader.onload = (event) => {
                            setFormSettings({...formSettings, siteAudio: event.target?.result as string});
                          };
                          reader.readAsDataURL(file);
                        }}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition mb-3"
                      />
                      
                      <label className="block text-sm font-medium text-neutral-300 mb-1">أو ضع رابط الموسيقى (أسرع وأفضل للأحجام الكبيرة)</label>
                      <input 
                        type="url" 
                        value={formSettings.siteAudio?.startsWith('http') ? formSettings.siteAudio : ''}
                        onChange={(e) => setFormSettings({...formSettings, siteAudio: e.target.value})}
                        placeholder="https://example.com/audio.mp3"
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition"
                        dir="ltr"
                      />

                      {formSettings.siteAudio && (
                        <div className="mt-2 text-xs text-red-500">تم تعيين الموسيقى بنجاح</div>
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
  /<div>\s*<label className="block text-sm font-medium text-neutral-300 mb-1">موسيقى خلفية الموقع \(حجم صغير MP3\/WAV\)<\/label>[\s\S]*?<\/div>\s*<\/div>/,
  newAudioInput + "\n"
);

fs.writeFileSync('src/AdminDashboard.tsx', code);
