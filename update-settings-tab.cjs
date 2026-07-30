const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const uploadHelper = `
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingField(fieldName);
    try {
      const { storage } = await import('./lib/firebase');
      const { ref, uploadBytes, getDownloadURL } = await import('firebase/storage');
      
      const fileExt = file.name.split('.').pop();
      const fileName = \`\${fieldName}_\${Date.now()}.\${fileExt}\`;
      const storageRef = ref(storage, \`settings/\${fileName}\`);
      
      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);
      
      setFormSettings(prev => ({ ...prev, [fieldName]: downloadURL }));
    } catch (err: any) {
      alert('فشل رفع الملف: ' + err.message);
    } finally {
      setUploadingField(null);
    }
  };
`;

code = code.replace(
  "  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {",
  uploadHelper + "\n  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {"
);

const settingsTabStart = "{activeTab === 'settings' && (";
const nextTabStart = "{activeTab === 'tiktok' &&";

const startIndex = code.indexOf(settingsTabStart);
const endIndex = code.indexOf(nextTabStart);

if (startIndex !== -1 && endIndex !== -1) {
  const newSettingsTab = `
        {activeTab === 'settings' && (
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">الإعدادات</h2>
            <form onSubmit={handleSaveSettings} className="space-y-6">
               <div className="space-y-6">
                  
                  {/* Hero Background */}
                  <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800">
                    <label className="block text-sm font-bold text-white mb-2">صورة الخلفية الأساسية (للموقع)</label>
                    <div className="flex flex-col gap-3">
                      <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'heroBackground')} className="text-sm text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-500/10 file:text-red-500 hover:file:bg-red-500/20" />
                      {uploadingField === 'heroBackground' && <div className="text-xs text-blue-400">جاري الرفع...</div>}
                      <p className="text-xs text-neutral-500">أو يمكنك وضع رابط مباشر للصورة:</p>
                      <input type="url" name="heroBackground" value={formSettings.heroBackground || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" placeholder="https://..." />
                      {formSettings.heroBackground && (
                        <div className="mt-2">
                          <img src={formSettings.heroBackground} alt="Preview" className="h-32 object-cover rounded-lg border border-neutral-800" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Admin Logo */}
                  <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800">
                    <label className="block text-sm font-bold text-white mb-2">لوجو الإدارة (يظهر في الدخول)</label>
                    <div className="flex flex-col gap-3">
                      <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'adminLogo')} className="text-sm text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-500/10 file:text-red-500 hover:file:bg-red-500/20" />
                      {uploadingField === 'adminLogo' && <div className="text-xs text-blue-400">جاري الرفع...</div>}
                      <p className="text-xs text-neutral-500">أو يمكنك وضع رابط مباشر للصورة:</p>
                      <input type="url" name="adminLogo" value={formSettings.adminLogo || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" placeholder="https://..." />
                      {formSettings.adminLogo && (
                        <div className="mt-2">
                          <img src={formSettings.adminLogo} alt="Preview" className="h-24 w-24 object-contain rounded-lg border border-neutral-800 bg-neutral-900" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Audio */}
                  <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800">
                    <label className="block text-sm font-bold text-white mb-2">موسيقى الموقع (تشتغل في الخلفية)</label>
                    <div className="flex flex-col gap-3">
                      <input type="file" accept="audio/*" onChange={(e) => handleFileUpload(e, 'siteAudio')} className="text-sm text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-500/10 file:text-red-500 hover:file:bg-red-500/20" />
                      {uploadingField === 'siteAudio' && <div className="text-xs text-blue-400">جاري الرفع...</div>}
                      <p className="text-xs text-neutral-500">أو يمكنك وضع رابط يوتيوب أو رابط ملف صوتي مباشر:</p>
                      <input type="url" name="siteAudio" value={formSettings.siteAudio || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" placeholder="https://youtube.com/watch?v=..." />
                      
                      {formSettings.siteAudio && (
                         <div className="mt-4 border-t border-neutral-800 pt-4">
                           <p className="text-sm text-neutral-400 mb-2">معاينة الموسيقى:</p>
                           {formSettings.siteAudio.includes('youtube.com') || formSettings.siteAudio.includes('youtu.be') ? (
                             <iframe 
                               src={\`https://www.youtube.com/embed/\${(formSettings.siteAudio.match(/(?:youtu\\.be\\/|v\\/|u\\/\\w\\/|embed\\/|watch\\?v=|&v=)([^#&?]*).*/) || [])[1]}?enablejsapi=1\`} 
                               className="w-full h-48 rounded-lg" 
                               allow="autoplay; encrypted-media" 
                             />
                           ) : (
                             <audio src={formSettings.siteAudio} controls className="w-full h-12" />
                           )}
                         </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-neutral-950 p-4 rounded-xl border border-neutral-800">
                    <div>
                      <label className="block text-sm font-bold text-neutral-300 mb-1">هاشتاج تيك توك الرئيسي</label>
                      <input type="text" name="mainHashtag" value={formSettings.mainHashtag || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-neutral-300 mb-1">رابط تيك توك</label>
                      <input type="url" name="tiktokLink" value={formSettings.tiktokLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-neutral-300 mb-1">رابط يوتيوب</label>
                      <input type="url" name="youtubeLink" value={formSettings.youtubeLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-neutral-300 mb-1">رابط فيسبوك</label>
                      <input type="url" name="facebookLink" value={formSettings.facebookLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-neutral-300 mb-1">رابط انستجرام</label>
                      <input type="url" name="instagramLink" value={formSettings.instagramLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-neutral-300 mb-1">رابط ديسكورد</label>
                      <input type="url" name="discordLink" value={formSettings.discordLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-neutral-300 mb-1">رابط واتساب</label>
                      <input type="url" name="whatsappLink" value={formSettings.whatsappLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-900 border border-neutral-800 p-3 rounded-lg text-white text-sm" />
                    </div>
                  </div>
               </div>
               
               <button type="submit" disabled={uploadingField !== null} className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 mt-6 rounded-lg flex items-center justify-center gap-2">
                 {uploadingField ? 'جاري الرفع...' : 'حفظ التغييرات'}
               </button>
               {isSaved && <span className="text-green-500 mr-4 block mt-2 font-bold">تم الحفظ بنجاح!</span>}
            </form>
          </div>
        )}

        `;
  
  code = code.substring(0, startIndex) + newSettingsTab + code.substring(endIndex);
  fs.writeFileSync('src/AdminDashboard.tsx', code);
} else {
  console.log("Could not find boundaries.");
}
