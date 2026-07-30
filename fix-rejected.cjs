const fs = require('fs');
let code = fs.readFileSync('src/pages/DesignerApplicationPage.tsx', 'utf-8');

const oldReject = `) : joinStatus === 'rejected' ? (
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-neutral-900/80 border border-neutral-700 rounded-3xl p-10 text-center flex flex-col items-center justify-center my-auto"
           >
             <X size={80} className="text-neutral-500 mb-6" />
             <h2 className="text-4xl font-black text-white mb-4">تم رفض الطلب</h2>
             <p className="text-neutral-400 text-lg">للأسف لم يتم قبول طلبك هذه المرة. يمكنك المحاولة لاحقاً بعد تطوير مهاراتك.</p>
           </motion.div>`;

const newReject = `) : joinStatus === 'rejected' ? (
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-neutral-900/80 border border-neutral-700 rounded-3xl p-10 text-center flex flex-col items-center justify-center my-auto"
           >
             <X size={80} className="text-red-500 mb-6" />
             <h2 className="text-4xl font-black text-white mb-4">تم رفض الطلب</h2>
             <p className="text-neutral-400 text-lg mb-8">للأسف لم يتم قبول طلبك هذه المرة. يمكنك المحاولة لاحقاً بعد تطوير مهاراتك.</p>
             <button
               onClick={() => {
                 if (requestId) {
                   import('firebase/firestore').then(({ doc, deleteDoc }) => {
                     deleteDoc(doc(db, 'joinRequests', requestId)).then(() => {
                       setJoinStatus('none');
                       setRequestId(null);
                       setSubmitted(false);
                     });
                   });
                 } else {
                   setJoinStatus('none');
                   setSubmitted(false);
                 }
               }}
               className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-xl transition-colors"
             >
               تقديم طلب من جديد
             </button>
           </motion.div>`;

code = code.replace(oldReject, newReject);
fs.writeFileSync('src/pages/DesignerApplicationPage.tsx', code);
