const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const newUploadLogic = `  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    let maxSize = 800 * 1024;
    
    // Firestore max document size is 1MB. Base64 encoding adds ~33% overhead.
    // So the absolute maximum file size is around 750KB.
    if (file.size > 750 * 1024) {
       alert("حجم الملف كبير جداً (أقصى حد هو 750 كيلوبايت بسبب قيود قاعدة البيانات). للملفات الأكبر (مثل الأغاني 2 ميجا)، يرجى رفعها على موقع خارجي (مثل ديسكورد) ونسخ 'الرابط المباشر' ولصقه في المربع أدناه.");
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

// Add a note about the audio to the user in the UI
const audioHtmlOld = `<label className="block text-sm font-bold text-neutral-300 mb-1">صوت الخلفية (موسيقى)</label>`;
const audioHtmlNew = `<label className="block text-sm font-bold text-neutral-300 mb-1">صوت الخلفية (موسيقى)</label>\n                      <p className="text-xs text-neutral-500 mb-2">أقصى حجم للرفع المباشر 750KB. للأغاني الأكبر، ارفعها على Discord وانسخ رابط الملف المباشر هنا.</p>`;
code = code.replace(audioHtmlOld, audioHtmlNew);

fs.writeFileSync('src/AdminDashboard.tsx', code);
