const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const uploadCode = `
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-1">لوجو الأدمن (صورة بجانب اسمك)</label>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            const img = new Image();
                            img.onload = () => {
                              const canvas = document.createElement('canvas');
                              const MAX_WIDTH = 400;
                              const MAX_HEIGHT = 400;
                              let width = img.width;
                              let height = img.height;
                              if (width > height) {
                                if (width > MAX_WIDTH) {
                                  height *= MAX_WIDTH / width;
                                  width = MAX_WIDTH;
                                }
                              } else {
                                if (height > MAX_HEIGHT) {
                                  width *= MAX_HEIGHT / height;
                                  height = MAX_HEIGHT;
                                }
                              }
                              canvas.width = width;
                              canvas.height = height;
                              const ctx = canvas.getContext('2d');
                              ctx?.drawImage(img, 0, 0, width, height);
                              setFormSettings({...formSettings, adminLogo: canvas.toDataURL('image/png', 0.9)});
                            };
                            img.src = event.target?.result as string;
                          };
                          reader.readAsDataURL(file);
                        }}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition"
                      />
                      {formSettings.adminLogo && (
                        <div className="mt-2 flex items-center gap-2">
                           <img src={formSettings.adminLogo} alt="Admin Logo" className="w-10 h-10 rounded-full object-cover border border-neutral-700" />
                           <span className="text-xs text-red-500">تم تحديد اللوجو بنجاح</span>
                        </div>
                      )}
                    </div>
`;

code = code.replace(
  /{formSettings.heroBackground && formSettings.heroBackground.startsWith\('data:image'\) && \([\s\S]*?<\/div>\s*\)\}\s*<\/div>/,
  match => match + "\n" + uploadCode
);

fs.writeFileSync('src/AdminDashboard.tsx', code);
