const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const visionRpSettings = `
                  {/* Vision RP Settings */}
                  <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800">
                    <label className="block text-sm font-bold text-white mb-2">سيرفر Vision RP</label>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs text-neutral-400 mb-1">لوجو السيرفر</label>
                        <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'visionRpLogo')} className="text-sm text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-500/10 file:text-red-500 hover:file:bg-red-500/20" />
                        <input type="url" name="visionRpLogo" value={formSettings.visionRpLogo || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm mt-2" placeholder="رابط مباشر للصورة..." />
                        {formSettings.visionRpLogo && (
                          <div className="mt-2">
                            <img src={formSettings.visionRpLogo} alt="Preview" className="h-16 w-16 object-contain rounded-lg border border-neutral-800 bg-neutral-900" />
                          </div>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs text-neutral-400 mb-1">رابط ديسكورد السيرفر</label>
                        <input type="url" name="visionRpDiscord" value={formSettings.visionRpDiscord || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" placeholder="https://discord.gg/..." />
                      </div>
                      <div>
                        <label className="block text-xs text-neutral-400 mb-1">مميزات السيرفر</label>
                        <textarea name="visionRpFeatures" value={formSettings.visionRpFeatures || ''} onChange={(e) => setFormSettings({...formSettings, visionRpFeatures: e.target.value})} className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm h-24" placeholder="اكتب مميزات السيرفر هنا..."></textarea>
                      </div>
                    </div>
                  </div>
`;

code = code.replace(
  /\{activeTab === 'settings' && \([\s\S]*?<div className="space-y-6">/,
  `{activeTab === 'settings' && (
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">الإعدادات</h2>
            <form onSubmit={handleSaveSettings} className="space-y-6">
               <div className="space-y-6">
${visionRpSettings}`
);

fs.writeFileSync('src/AdminDashboard.tsx', code);
