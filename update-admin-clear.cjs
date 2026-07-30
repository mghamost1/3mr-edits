const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const oldHeader = `<h2 className="text-2xl font-bold mb-4">طلبات الانضمام ({requests.length})</h2>`;
const newHeader = `<div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">طلبات الانضمام ({requests.length})</h2>
              <button 
                onClick={() => {
                  if (confirm('هل أنت متأكد من رغبتك في حذف جميع الطلبات الحالية والبدء من جديد؟')) {
                    import('firebase/firestore').then(({ doc, deleteDoc }) => {
                      requests.forEach(req => {
                        deleteDoc(doc(db, 'joinRequests', req.id)).catch(console.error);
                      });
                    });
                  }
                }}
                className="bg-red-900/50 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition-colors border border-red-500/30"
              >
                مسح جميع الطلبات
              </button>
            </div>`;

code = code.replace(oldHeader, newHeader);

fs.writeFileSync('src/AdminDashboard.tsx', code);
