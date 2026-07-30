const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const oldUploadHelper = `  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingField(fieldName);
    setUploadProgress(0);
    try {
      const { storage } = await import('./lib/firebase');
      const { ref, uploadBytesResumable, getDownloadURL } = await import('firebase/storage');
      
      const fileExt = file.name.split('.').pop();
      const fileName = \\\`\\\${fieldName}_\\\${Date.now()}.\\\${fileExt}\\\`;
      const storageRef = ref(storage, \\\`settings/\\\${fileName}\\\`);
      
      const uploadTask = uploadBytesResumable(storageRef, file);
      
      uploadTask.on('state_changed', 
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(Math.round(progress));
        },
        (error) => {
          alert('فشل رفع الملف: ' + error.message);
          setUploadingField(null);
        },
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          setFormSettings(prev => ({ ...prev, [fieldName]: downloadURL }));
          setUploadingField(null);
        }
      );
    } catch (err: any) {
      alert('فشل رفع الملف: ' + err.message);
      setUploadingField(null);
    }
  };`;

const newUploadHelper = `  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingField(fieldName);
    setUploadProgress(10);
    try {
      const { storage } = await import('./lib/firebase');
      const { ref, uploadBytes, getDownloadURL } = await import('firebase/storage');
      
      const fileExt = file.name.split('.').pop();
      const fileName = \\\`\\\${fieldName}_\\\${Date.now()}.\\\${fileExt}\\\`;
      const storageRef = ref(storage, \\\`settings/\\\${fileName}\\\`);
      
      setUploadProgress(50);
      await uploadBytes(storageRef, file);
      
      setUploadProgress(90);
      const downloadURL = await getDownloadURL(storageRef);
      
      setFormSettings(prev => ({ ...prev, [fieldName]: downloadURL }));
      setUploadProgress(100);
      setTimeout(() => setUploadingField(null), 1000);
    } catch (err: any) {
      alert('فشل رفع الملف: ' + err.message);
      setUploadingField(null);
    }
  };`;

if(code.includes('uploadBytesResumable')) {
    code = code.replace(/const handleFileUpload = async[\s\S]*?catch \(err: any\) \{[\s\S]*?setUploadingField\(null\);\n    \}\n  \};/, newUploadHelper);
}

fs.writeFileSync('src/AdminDashboard.tsx', code);
