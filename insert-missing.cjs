const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const missingFuncs = `
  const handleSaveSettings = async (e: React.FormEvent) => {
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
       const { db } = await import('./lib/firebase');
       const { doc, setDoc } = await import('firebase/firestore');
       const docRef = doc(db, 'settings', 'main');
       await setDoc(docRef, formSettings);
       setIsSaved(true);
       setTimeout(() => setIsSaved(false), 3000);
    } catch (err: any) {
       alert("خطأ أثناء الحفظ: " + err.message);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (e.target.name === 'kickUsername') {
      try {
        if (value.includes('kick.com/')) {
          value = value.split('kick.com/')[1].split('/')[0].split('?')[0];
        }
      } catch (err) {}
    }
    setFormSettings({ ...formSettings, [e.target.name]: value });
  };
`;

code = code.replace(
  /const handleEdit = \(d: any\) => \{/,
  missingFuncs + "\n\n  const handleEdit = (d: any) => {"
);

fs.writeFileSync('src/AdminDashboard.tsx', code);
