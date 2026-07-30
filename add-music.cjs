const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const oldInput = `<label className="block text-sm font-bold text-neutral-300 mb-1">الهاشتاج الرسمي لـ تيك توك</label>`;
const newInputs = `<div>
                      <label className="block text-sm font-bold text-neutral-300 mb-1">رابط الموسيقى بالخلفية (MP3)</label>
                      <input type="url" name="bgMusicUrl" value={formSettings.bgMusicUrl || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" placeholder="https://.../music.mp3" />
                    </div>
                    <label className="block text-sm font-bold text-neutral-300 mb-1">الهاشتاج الرسمي لـ تيك توك</label>`;

code = code.replace(oldInput, newInputs);
fs.writeFileSync('src/AdminDashboard.tsx', code);
