const fs = require('fs');
let code = fs.readFileSync('src/pages/DesignerApplicationPage.tsx', 'utf-8');

const oldBtn = `onClick={() => {
                 if (requestId) {
                   import('firebase/firestore').then(({ doc, deleteDoc }) => {
                     deleteDoc(doc(db, 'joinRequests', requestId)).then(() => {
                       setJoinStatus('none');
                       setRequestId(null);
                       setSubmitted(false);
                       setRejectionReason(null);
                     });
                   });
                 } else {
                   setJoinStatus('none');
                   setSubmitted(false);
                   setRejectionReason(null);
                 }
               }}`;

const newBtn = `onClick={() => {
                 if (requestId) {
                   import('firebase/firestore').then(({ doc, deleteDoc }) => {
                     deleteDoc(doc(db, 'joinRequests', requestId))
                     .then(() => {
                       setJoinStatus('none');
                       setRequestId(null);
                       setSubmitted(false);
                       setRejectionReason(null);
                     })
                     .catch((err) => {
                       console.error("Error deleting request:", err);
                       // Even if it fails (e.g. rules), reset UI to allow retry
                       setJoinStatus('none');
                       setRequestId(null);
                       setSubmitted(false);
                       setRejectionReason(null);
                     });
                   });
                 } else {
                   setJoinStatus('none');
                   setSubmitted(false);
                   setRejectionReason(null);
                 }
               }}`;

code = code.replace(oldBtn, newBtn);
fs.writeFileSync('src/pages/DesignerApplicationPage.tsx', code);
