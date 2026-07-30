const fs = require('fs');
let code = fs.readFileSync('src/pages/DesignerApplicationPage.tsx', 'utf-8');

const oldHook = `const [requestId, setRequestId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState<string | null>(null);`;
  
const newHook = `const [requestId, setRequestId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState<string | null>(null);
  const [adminMessage, setAdminMessage] = useState<string | null>(null);`;

code = code.replace(oldHook, newHook);

const oldUseEffect1 = `const reqDoc = snapshot.docs[0];
          setRequestId(reqDoc.id);
          setJoinStatus(reqDoc.data().status as any);
          setRejectionReason(reqDoc.data().rejectionReason || null);`;
          
const newUseEffect1 = `const reqDoc = snapshot.docs[0];
          setRequestId(reqDoc.id);
          setJoinStatus(reqDoc.data().status as any);
          setRejectionReason(reqDoc.data().rejectionReason || null);
          setAdminMessage(reqDoc.data().adminMessage || null);`;
          
code = code.replace(oldUseEffect1, newUseEffect1);

const oldUseEffect2 = `if (docSnap.exists()) {
             setJoinStatus(docSnap.data().status as any);
             setRejectionReason(docSnap.data().rejectionReason || null);
          }`;
          
const newUseEffect2 = `if (docSnap.exists()) {
             setJoinStatus(docSnap.data().status as any);
             setRejectionReason(docSnap.data().rejectionReason || null);
             setAdminMessage(docSnap.data().adminMessage || null);
          }`;
          
code = code.replace(oldUseEffect2, newUseEffect2);

const oldPendingUi = `<p className="text-neutral-300 text-lg">راجعنا طلبك وهنرد عليك في أقرب وقت.</p>`;

const newPendingUi = `<p className="text-neutral-300 text-lg mb-4">راجعنا طلبك وهنرد عليك في أقرب وقت.</p>
             {adminMessage && (
               <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-4 w-full text-blue-200 mt-4">
                 <p className="font-bold mb-2 flex items-center justify-center gap-2 text-blue-400">
                    <MessageSquare size={18} /> رسالة من الإدارة:
                 </p>
                 <p className="whitespace-pre-wrap leading-relaxed">{adminMessage}</p>
               </div>
             )}`;

code = code.replace(oldPendingUi, newPendingUi);

fs.writeFileSync('src/pages/DesignerApplicationPage.tsx', code);
