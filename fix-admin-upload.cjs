const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const newUploadLogic = `  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 800 * 1024) {
       alert("حجم الملف كبير جداً (يجب أن يكون أقل من 800 كيلوبايت لرفعه مباشرة). للملفات الكبيرة، استخدم رابط مباشر.");
       return;
    }

    setUploadingField(fieldName);
    setUploadProgress(50);
    
    try {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormSettings(prev => ({ ...prev, [fieldName]: base64String }));
        setUploadProgress(100);
        setTimeout(() => setUploadingField(null), 500);
      };
      reader.onerror = () => {
        alert("حدث خطأ أثناء قراءة الملف");
        setUploadingField(null);
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      alert('فشل رفع الملف: ' + err.message);
      setUploadingField(null);
    }
  };`;

code = code.replace(
  /const handleFileUpload = async[\s\S]*?catch \(err: any\) \{[\s\S]*?setUploadingField\(null\);\n    \}\n  \};/,
  newUploadLogic
);

fs.writeFileSync('src/AdminDashboard.tsx', code);
