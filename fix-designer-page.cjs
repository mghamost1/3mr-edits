const fs = require('fs');
let code = fs.readFileSync('src/pages/DesignerApplicationPage.tsx', 'utf-8');

code = code.replace(
  "import { db } from '../lib/firebase';",
  "import { db } from '../lib/firebase';\nimport { useDiscordAuth } from '../hooks/useDiscordAuth';\nimport { useSettings } from '../hooks/useSettings';"
);

// We need to inject the hooks
const hooksReplacement = `export default function DesignerApplicationPage() {
  const { settings } = useSettings();
  const { discordUser, login } = useDiscordAuth(settings?.discordClientId);
  const [joinStatus, setJoinStatus] = useState<'none' | 'pending' | 'approved' | 'rejected'>('none');
  const [requestId, setRequestId] = useState<string | null>(null);`;

code = code.replace(/export default function DesignerApplicationPage\(\) \{[\s\S]*?const \[requestId, setRequestId\] = useState<string \| null>\(null\);/, hooksReplacement);

// Fix useEffect that used sessionStorage
const useEffectReplacement = `useEffect(() => {
    if (discordUser) {
      const q = query(collection(db, 'joinRequests'), where('discordId', '==', discordUser.id));
      getDocs(q).then((snapshot) => {
        if (!snapshot.empty) {
          const reqDoc = snapshot.docs[0];
          setRequestId(reqDoc.id);
          setJoinStatus(reqDoc.data().status as any);
        }
      });
    }
  }, [discordUser]);`;

code = code.replace(/useEffect\(\(\) => \{[\s\S]*?const user = sessionStorage\.getItem\('discordUser'\);[\s\S]*?if \(user\) \{[\s\S]*?setDiscordUser\(parsedUser\);[\s\S]*?const q = query[\s\S]*?\}\);[\s\S]*?\}[\s\S]*?\}, \[\]\);/, useEffectReplacement);

// Fix the login button
code = code.replace(
  /onClick=\{\(\) => \{[\s\S]*?const clientId = "1342618645712470129";[\s\S]*?const redirectUri = encodeURIComponent\(window\.location\.origin\);[\s\S]*?window\.location\.href = `https:\/\/discord\.com\/api\/oauth2\/authorize\?client_id=\$\{clientId\}&redirect_uri=\$\{redirectUri\}&response_type=token&scope=identify`;[\s\S]*?\}\}/,
  "onClick={login}"
);

fs.writeFileSync('src/pages/DesignerApplicationPage.tsx', code);
