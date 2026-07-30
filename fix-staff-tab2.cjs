const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const oldStaffTab = `{activeTab === 'staff' && (
           <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4">الفريق</h2>
              <p className="text-neutral-400">إدارة الفريق (هذه الميزة يمكن تطويرها لاحقاً).</p>
           </div>
        )}`;

const newStaffTab = `        {activeTab === 'staff' && (
           <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2"><Users className="text-red-500" /> إدارة فريق العمل</h2>
                {(userRole === 'مدير الموقع' || userRole === 'الاونر' || userRole === 'كو اونر') && (
                  <button onClick={() => setEditingStaff({})} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                    <Plus size={18} /> إضافة عضو جديد
                  </button>
                )}
              </div>

              {editingStaff && (
                 <div className="bg-neutral-950 p-6 rounded-xl border border-neutral-800 mb-6">
                    <h3 className="font-bold text-lg mb-4">{editingStaff.id ? 'تعديل عضو' : 'إضافة عضو جديد'}</h3>
                    <form onSubmit={async (e) => {
                       e.preventDefault();
                       try {
                          if (editingStaff.id) {
                            await updateDoc(doc(db, 'staff', editingStaff.id), editingStaff);
                          } else {
                            await addDoc(collection(db, 'staff'), {
                              ...editingStaff,
                              createdAt: serverTimestamp()
                            });
                          }
                          setEditingStaff(null);
                       } catch (err) {
                          alert('حدث خطأ أثناء الحفظ');
                       }
                    }} className="space-y-4">
                       <div>
                         <label className="block text-sm text-neutral-400 mb-1">الاسم</label>
                         <input type="text" value={editingStaff.name || ''} onChange={e => setEditingStaff({...editingStaff, name: e.target.value})} required className="w-full bg-neutral-900 border border-neutral-800 rounded p-2 text-white" />
                       </div>
                       <div>
                         <label className="block text-sm text-neutral-400 mb-1">الإيميل (لتسجيل الدخول)</label>
                         <input type="email" value={editingStaff.email || ''} onChange={e => setEditingStaff({...editingStaff, email: e.target.value})} required className="w-full bg-neutral-900 border border-neutral-800 rounded p-2 text-white text-left" dir="ltr" />
                       </div>
                       <div>
                         <label className="block text-sm text-neutral-400 mb-1">كلمة المرور</label>
                         <input type="text" value={editingStaff.password || ''} onChange={e => setEditingStaff({...editingStaff, password: e.target.value})} required className="w-full bg-neutral-900 border border-neutral-800 rounded p-2 text-white text-left" dir="ltr" />
                       </div>
                       <div>
                         <label className="block text-sm text-neutral-400 mb-1">الرتبة (Role)</label>
                         <select value={editingStaff.role || ''} onChange={e => setEditingStaff({...editingStaff, role: e.target.value})} required className="w-full bg-neutral-900 border border-neutral-800 rounded p-2 text-white">
                           <option value="">اختر الرتبة</option>
                           <option value="الاونر">الاونر (Owner)</option>
                           <option value="كو اونر">كو اونر (Co-Owner)</option>
                           <option value="مطور الموقع">مطور الموقع (Developer)</option>
                           <option value="التقديمات">التقديمات (Applications)</option>
                           <option value="ادارة التيك توك">إدارة التيك توك</option>
                         </select>
                       </div>
                       <div className="flex gap-2 pt-2">
                         <button type="submit" className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">حفظ</button>
                         <button type="button" onClick={() => setEditingStaff(null)} className="bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-2 rounded">إلغاء</button>
                       </div>
                    </form>
                 </div>
              )}

              <div className="grid gap-4">
                 {staffList.map(staff => (
                    <div key={staff.id} className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 flex justify-between items-center">
                       <div>
                          <div className="font-bold text-lg text-white">{staff.name}</div>
                          <div className="text-sm text-neutral-400 font-mono" dir="ltr">{staff.email}</div>
                          <div className="mt-2 inline-block px-2.5 py-1 bg-red-500/10 text-red-500 rounded text-xs font-bold border border-red-500/20">{staff.role}</div>
                       </div>
                       {(userRole === 'مدير الموقع' || userRole === 'الاونر' || userRole === 'كو اونر') && (
                         <div className="flex gap-2">
                            <button onClick={() => setEditingStaff(staff)} className="p-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg"><Edit2 size={16} /></button>
                            <button onClick={async () => {
                               if (window.confirm('هل أنت متأكد من الحذف؟')) {
                                  await deleteDoc(doc(db, 'staff', staff.id));
                               }
                            }} className="p-2 bg-red-600/20 hover:bg-red-600/40 text-red-500 rounded-lg"><Trash2 size={16} /></button>
                         </div>
                       )}
                    </div>
                 ))}
                 {staffList.length === 0 && (
                   <div className="text-center text-neutral-500 py-8">لا يوجد أعضاء في الفريق حالياً</div>
                 )}
              </div>
           </div>
        )}`;

code = code.replace(oldStaffTab, newStaffTab);
fs.writeFileSync('src/AdminDashboard.tsx', code);
