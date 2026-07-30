const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const visionInputs = `                    <div>
                      <label className="block text-sm font-bold text-neutral-300 mb-1">رابط ديسكورد Vision RP</label>
                      <input type="url" name="visionRpDiscord" value={formSettings.visionRpDiscord || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" placeholder="https://discord.gg/..." />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-neutral-300 mb-1">رابط موقع Vision</label>
                      <input type="url" name="visionWebsiteLink" value={formSettings.visionWebsiteLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" placeholder="https://vision-rp.com" />
                    </div>`;

code = code.replace(
  `                    <div>
                      <label className="block text-sm font-bold text-neutral-300 mb-1">رابط ديسكورد Vision RP</label>
                      <input type="url" name="visionRpDiscord" value={formSettings.visionRpDiscord || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" placeholder="https://discord.gg/..." />
                    </div>`,
  visionInputs
);

fs.writeFileSync('src/AdminDashboard.tsx', code);
