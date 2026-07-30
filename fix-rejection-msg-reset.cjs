const fs = require('fs');
let code = fs.readFileSync('src/pages/DesignerApplicationPage.tsx', 'utf-8');

const oldReset = `setJoinStatus('none');
                       setRequestId(null);
                       setSubmitted(false);`;
                       
const newReset = `setJoinStatus('none');
                       setRequestId(null);
                       setSubmitted(false);
                       setRejectionReason(null);`;

code = code.replace(oldReset, newReset);

const oldReset2 = `setJoinStatus('none');
                   setSubmitted(false);`;

const newReset2 = `setJoinStatus('none');
                   setSubmitted(false);
                   setRejectionReason(null);`;

code = code.replace(oldReset2, newReset2);
fs.writeFileSync('src/pages/DesignerApplicationPage.tsx', code);
