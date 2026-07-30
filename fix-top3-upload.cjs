const fs = require('fs');
let code = fs.readFileSync('src/components/Top3DesignersTab.tsx', 'utf-8');

const newUploadLogic = `  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, designerId: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (limit to 500KB for Firestore)
    if (file.size > 500 * 1024) {
       alert("حجم الصورة كبير جداً، يرجى اختيار صورة حجمها أقل من 500 كيلوبايت");
       return;
    }

    setUploadingId(designerId);
    setUploadProgress(50);
    
    try {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        handleUpdate(designerId, 'imageUrl', base64String);
        setUploadProgress(100);
        setTimeout(() => setUploadingId(null), 500);
      };
      reader.onerror = () => {
        alert("حدث خطأ أثناء قراءة الملف");
        setUploadingId(null);
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      alert('فشل رفع الملف: ' + err.message);
      setUploadingId(null);
    }
  };`;

code = code.replace(
  /const \[uploadingId, setUploadingId\] = useState<string \| null>\(null\);[\s\S]*?catch \(err: any\) \{[\s\S]*?setUploadingId\(null\);\n    \}\n  \};/,
  newUploadLogic
);

fs.writeFileSync('src/components/Top3DesignersTab.tsx', code);
