const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const oldVision = `                      <div>
                        <label className="block text-xs text-neutral-400 mb-1">رابط ديسكورد السيرفر</label>
                        <input type="url" name="visionRpDiscord" value={formSettings.visionRpDiscord || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" placeholder="https://discord.gg/..." />
                      </div>`;

const newVision = `                      <div>
                        <label className="block text-xs text-neutral-400 mb-1">رابط ديسكورد السيرفر</label>
                        <input type="url" name="visionRpDiscord" value={formSettings.visionRpDiscord || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" placeholder="https://discord.gg/..." />
                      </div>
                      <div>
                        <label className="block text-xs text-neutral-400 mb-1">رابط موقع Vision RP</label>
                        <input type="url" name="visionWebsiteLink" value={formSettings.visionWebsiteLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" placeholder="https://..." />
                      </div>`;

code = code.replace(oldVision, newVision);
fs.writeFileSync('src/AdminDashboard.tsx', code);
