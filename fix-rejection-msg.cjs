const fs = require('fs');
let code = fs.readFileSync('src/pages/DesignerApplicationPage.tsx', 'utf-8');

const hookStart = `const [joinStatus, setJoinStatus] = useState<'none' | 'pending' | 'approved' | 'rejected'>('none');
  const [requestId, setRequestId] = useState<string | null>(null);`;
  
const hookNew = `const [joinStatus, setJoinStatus] = useState<'none' | 'pending' | 'approved' | 'rejected'>('none');
  const [requestId, setRequestId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState<string | null>(null);`;

code = code.replace(hookStart, hookNew);

const effectUpdate1 = `const reqDoc = snapshot.docs[0];
          setRequestId(reqDoc.id);
          setJoinStatus(reqDoc.data().status as any);`;

const effectUpdateNew1 = `const reqDoc = snapshot.docs[0];
          setRequestId(reqDoc.id);
          setJoinStatus(reqDoc.data().status as any);
          setRejectionReason(reqDoc.data().rejectionReason || null);`;
          
code = code.replace(effectUpdate1, effectUpdateNew1);

const effectUpdate2 = `if (docSnap.exists()) {
             setJoinStatus(docSnap.data().status as any);
          }`;

const effectUpdateNew2 = `if (docSnap.exists()) {
             setJoinStatus(docSnap.data().status as any);
             setRejectionReason(docSnap.data().rejectionReason || null);
          }`;
          
code = code.replace(effectUpdate2, effectUpdateNew2);

const uiUpdate = `<p className="text-neutral-400 text-lg mb-8">للأسف لم يتم قبول طلبك هذه المرة. يمكنك المحاولة لاحقاً بعد تطوير مهاراتك.</p>`;

const uiUpdateNew = `<p className="text-neutral-400 text-lg mb-4">للأسف لم يتم قبول طلبك هذه المرة. يمكنك المحاولة لاحقاً بعد تطوير مهاراتك.</p>
             {rejectionReason && (
               <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4 mb-8 text-red-200">
                 <p className="font-bold mb-1">سبب الرفض:</p>
                 <p>{rejectionReason}</p>
               </div>
             )}`;

code = code.replace(uiUpdate, uiUpdateNew);
fs.writeFileSync('src/pages/DesignerApplicationPage.tsx', code);
