const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const oldUpdate = `const updateRequestStatus = async (request: JoinRequest, status: 'approved' | 'rejected') => {
    try {
      await updateDoc(doc(db, 'joinRequests', request.id), { status });
      if (status === 'approved') {
        alert('تم الموافقة على الطلب بنجاح');
      }
    } catch (e) {
      console.error(e);
      alert('حصل مشكلة أثناء تحديث الطلب');
    }
  };`;

const newUpdate = `const updateRequestStatus = async (request: JoinRequest, status: 'approved' | 'rejected') => {
    try {
      if (status === 'rejected') {
        const reason = window.prompt("سبب الرفض (اختياري، سيظهر للمصمم):");
        await updateDoc(doc(db, 'joinRequests', request.id), { status, rejectionReason: reason || null });
      } else {
        await updateDoc(doc(db, 'joinRequests', request.id), { status });
        alert('تم الموافقة على الطلب بنجاح');
      }
    } catch (e) {
      console.error(e);
      alert('حصل مشكلة أثناء تحديث الطلب');
    }
  };`;

code = code.replace(oldUpdate, newUpdate);
fs.writeFileSync('src/AdminDashboard.tsx', code);
