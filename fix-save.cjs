const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

code = code.replace(
  /const handleSaveSettings = async \(e: React\.FormEvent\) => \{[\s\S]*?if \(success\) \{[\s\S]*?\} else \{[\s\S]*?\}\s*\};/g,
  ""
);

code = code.replace(
  /const handleSaveSettings = async \(e: React\.FormEvent\) => \{[\s\S]*?if \(success\) \{[\s\S]*?\}\s*\};/,
  `const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("الرجاء تسجيل الدخول أولاً لحفظ البيانات");
      return;
    }
    
    // Check payload size roughly
    const payloadString = JSON.stringify(formSettings);
    if (payloadString.length > 1000000) {
       alert("حجم البيانات كبير جداً (أكثر من 1 ميجابايت). يرجى تقليل حجم الصور أو استخدام روابط بدل الملفات للموسيقى.");
       return;
    }

    try {
       const success = await saveSettings(formSettings);
       if (success) {
         setIsSaved(true);
         setTimeout(() => setIsSaved(false), 3000);
       } else {
         alert("حدث خطأ أثناء الحفظ. تأكد من حجم الملفات (يجب أن يكون أقل من 1 ميجابايت)");
       }
    } catch (err: any) {
       alert("خطأ: " + err.message);
    }
  };`
);

fs.writeFileSync('src/AdminDashboard.tsx', code);
