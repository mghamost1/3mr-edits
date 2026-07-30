const fs = require('fs');
let code = fs.readFileSync('src/components/Top3DesignersTab.tsx', 'utf-8');

const newUploadLogic = `  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, designerId: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingId(designerId);
    setUploadProgress(10);
    try {
      const { storage } = await import('../lib/firebase');
      const { ref, uploadBytes, getDownloadURL } = await import('firebase/storage');
      
      const fileExt = file.name.split('.').pop();
      const fileName = \`designer_\${designerId}_\${Date.now()}.\${fileExt}\`;
      const storageRef = ref(storage, \`designers/\${fileName}\`);
      
      setUploadProgress(50);
      await uploadBytes(storageRef, file);
      
      setUploadProgress(90);
      const downloadURL = await getDownloadURL(storageRef);
      
      handleUpdate(designerId, 'imageUrl', downloadURL);
      
      setUploadProgress(100);
      setTimeout(() => setUploadingId(null), 1000);
    } catch (err: any) {
      alert('فشل رفع الملف: ' + err.message);
      setUploadingId(null);
    }
  };
`;

code = code.replace(
  'const [loading, setLoading] = useState(true);',
  'const [loading, setLoading] = useState(true);\n' + newUploadLogic
);

// Replace the image url input with a file input + url input
code = code.replace(
  /<div>\s*<label className="block text-sm text-neutral-400 mb-1">رابط الصورة \(اختياري\)<\/label>\s*<input\s*type="text"\s*value=\{designer.imageUrl \|\| ''\}\s*onChange=\{\(e\) => handleUpdate\(designer.id, 'imageUrl', e.target.value\)\}\s*className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-white"\s*placeholder="رابط مباشر للصورة"\s*dir="ltr"\s*\/>\s*<\/div>/,
  `<div>
                <label className="block text-sm text-neutral-400 mb-1">الصورة</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, designer.id)}
                  className="text-sm text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-500/10 file:text-emerald-500 hover:file:bg-emerald-500/20 mb-2 w-full"
                />
                {uploadingId === designer.id && <div className="text-xs text-emerald-400 mb-2">جاري الرفع... {uploadProgress}%</div>}
                <input
                  type="text"
                  value={designer.imageUrl || ''}
                  onChange={(e) => handleUpdate(designer.id, 'imageUrl', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-white"
                  placeholder="أو ضع رابط مباشر للصورة"
                  dir="ltr"
                />
                {designer.imageUrl && (
                  <div className="mt-2">
                     <img src={designer.imageUrl} alt="Preview" className="h-12 w-12 object-cover rounded-full border border-neutral-700" />
                  </div>
                )}
              </div>`
);

fs.writeFileSync('src/components/Top3DesignersTab.tsx', code);
