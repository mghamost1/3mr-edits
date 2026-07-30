const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const oldUpdate = `const updateRequestStatus = async (request: JoinRequest, status: 'approved' | 'rejected') => {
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

const newUpdate = `const updateRequestStatus = async (request: JoinRequest, status: 'approved' | 'rejected' | 'pending') => {
    try {
      if (status === 'rejected') {
        const reason = window.prompt("سبب الرفض (اختياري، سيظهر للمصمم):");
        await updateDoc(doc(db, 'joinRequests', request.id), { status, rejectionReason: reason || null });
      } else if (status === 'approved') {
        await updateDoc(doc(db, 'joinRequests', request.id), { status, adminMessage: null });
        alert('تم الموافقة على الطلب بنجاح');
      } else {
        await updateDoc(doc(db, 'joinRequests', request.id), { status });
      }
    } catch (e) {
      console.error(e);
      alert('حصل مشكلة أثناء تحديث الطلب');
    }
  };

  const sendDirectMessage = async (request: any) => {
    const msg = window.prompt("اكتب رسالة للمصمم (ستظهر له في صفحة الطلب):", request.adminMessage || "");
    if (msg !== null) {
      try {
        await updateDoc(doc(db, 'joinRequests', request.id), { adminMessage: msg });
        alert("تم إرسال الرسالة للمصمم");
      } catch (e) {
        console.error(e);
        alert("فشل إرسال الرسالة");
      }
    }
  };`;

code = code.replace(oldUpdate, newUpdate);

const oldCard = `<h3 className="font-bold text-lg mb-2">{req.name}</h3>
                  <p className="text-sm text-neutral-400 mb-1">السن: {req.age}</p>
                  <p className="text-sm text-neutral-400 mb-1">رقم الهاتف: {req.phone}</p>
                  <p className="text-sm text-neutral-400 mb-1">الخبرة: {req.experience}</p>
                  {req.portfolio && <a href={req.portfolio} target="_blank" rel="noreferrer" className="text-red-500 text-sm block mb-1">رابط معرض الأعمال</a>}
                  <p className="text-sm text-neutral-300 mt-2 p-2 bg-neutral-950 rounded-lg">{req.reason}</p>
                  <p className="text-xs text-neutral-500 mt-2">الحالة: {req.status}</p>
                  <div className="flex gap-2 mt-4">
                     <button onClick={() => updateRequestStatus(req, 'approved')} className="flex-1 bg-green-600/20 text-green-500 py-2 rounded-lg text-sm hover:bg-green-600/30">موافقة</button>
                     <button onClick={() => updateRequestStatus(req, 'rejected')} className="flex-1 bg-red-600/20 text-red-500 py-2 rounded-lg text-sm hover:bg-red-600/30">رفض</button>
                  </div>`;

const newCard = `<div className="flex items-center gap-3 mb-3">
                    <img src={req.discordAvatar || 'https://api.dicebear.com/7.x/initials/svg?seed=U'} alt={req.discordUsername} className="w-10 h-10 rounded-full" />
                    <div>
                      <h3 className="font-bold text-lg">{req.name}</h3>
                      <p className="text-xs text-neutral-400">@{req.discordUsername}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm text-neutral-400 mb-4">
                    <p>السن: <span className="text-white">{req.age}</span></p>
                    <p>الهاتف: <span className="text-white" dir="ltr">{req.phone || 'لا يوجد'}</span></p>
                    <p>النوع: <span className="text-white">{req.designType === 'video' ? 'فيديو' : req.designType === 'image' ? 'صور' : 'الاثنين'}</span></p>
                  </div>
                  <div className="flex flex-col gap-2 mb-4">
                    {req.sampleLink && <a href={req.sampleLink} target="_blank" rel="noreferrer" className="text-red-400 hover:text-red-300 bg-red-500/10 p-2 rounded border border-red-500/20 text-center text-sm">عرض نموذج الأعمال</a>}
                    {req.tiktokLink && <a href={req.tiktokLink} target="_blank" rel="noreferrer" className="text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 p-2 rounded border border-indigo-500/20 text-center text-sm">حساب تيك توك</a>}
                  </div>
                  
                  <p className="text-xs text-neutral-500 mt-2 mb-2 border-t border-neutral-800 pt-2">
                    الحالة: <span className={req.status === 'pending' ? 'text-yellow-500' : req.status === 'approved' ? 'text-green-500' : 'text-red-500'}>{req.status === 'pending' ? 'قيد المراجعة' : req.status === 'approved' ? 'مقبول' : req.status === 'rejected' ? 'مرفوض' : req.status}</span>
                  </p>
                  
                  <div className="flex flex-col gap-2 mt-4">
                     <div className="flex gap-2">
                       <button onClick={() => updateRequestStatus(req, 'approved')} className="flex-1 bg-green-600/20 text-green-500 py-2 rounded-lg text-sm hover:bg-green-600/30">موافقة</button>
                       <button onClick={() => updateRequestStatus(req, 'rejected')} className="flex-1 bg-red-600/20 text-red-500 py-2 rounded-lg text-sm hover:bg-red-600/30">رفض</button>
                     </div>
                     <div className="flex gap-2">
                       <button onClick={() => updateRequestStatus(req, 'pending')} className="flex-1 bg-yellow-600/20 text-yellow-500 py-2 rounded-lg text-sm hover:bg-yellow-600/30 transition-colors">قيد المراجعة</button>
                       <button onClick={() => sendDirectMessage(req)} className="flex-1 bg-blue-600/20 text-blue-400 py-2 rounded-lg text-sm hover:bg-blue-600/30 transition-colors border border-blue-500/20">رسالة للمصمم</button>
                     </div>
                  </div>`;

code = code.replace(oldCard, newCard);
fs.writeFileSync('src/AdminDashboard.tsx', code);
