const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const missingInputs = `
                  <div className="space-y-4 pt-4">
                    <h3 className="text-lg font-bold text-white border-b border-neutral-800 pb-2">إعدادات الموقع الأساسية</h3>
                    
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-1">هاشتاج التيك توك الرئيسي</label>
                      <input 
                        type="text" 
                        name="mainHashtag"
                        value={formSettings.mainHashtag || ''}
                        onChange={handleChange}
                        placeholder="#هاشتاج_المصممين"
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition"
                        dir="ltr"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-1">يوزر حساب Kick (للايف)</label>
                      <input 
                        type="text" 
                        name="kickUsername"
                        value={formSettings.kickUsername || ''}
                        onChange={handleChange}
                        placeholder="3mr5rtoum"
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition"
                        dir="ltr"
                      />
                    </div>
                  </div>
`;

code = code.replace(
  /<div className="space-y-4 pt-4">\s*<h3 className="text-lg font-bold text-white border-b border-neutral-800 pb-2">الروابط<\/h3>/,
  missingInputs + '\n\n                  <div className="space-y-4 pt-4">\n                    <h3 className="text-lg font-bold text-white border-b border-neutral-800 pb-2">الروابط</h3>'
);

fs.writeFileSync('src/AdminDashboard.tsx', code);
