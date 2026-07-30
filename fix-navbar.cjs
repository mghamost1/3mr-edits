const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const navOld = `function Navbar({ settings }: { settings?: any }) {
  const { discordUser, login, logout } = useDiscordAuth(settings?.discordClientId);

  return (`;

const navNew = `function Navbar({ settings }: { settings?: any }) {
  const { discordUser, login, logout } = useDiscordAuth(settings?.discordClientId);
  const [isApproved, setIsApproved] = React.useState(false);

  React.useEffect(() => {
    if (discordUser) {
      import('firebase/firestore').then(({ query, collection, where, getDocs }) => {
        const q = query(collection(db, 'joinRequests'), where('discordId', '==', discordUser.id));
        getDocs(q).then(snap => {
          if (!snap.empty && snap.docs[0].data().status === 'approved') {
            setIsApproved(true);
          }
        });
      });
    }
  }, [discordUser]);

  return (`;

code = code.replace(navOld, navNew);

const navBtnOld = `<span className="text-sm font-semibold text-white">{discordUser.global_name || discordUser.username}</span>
                <button onClick={logout} className="ml-2 text-xs text-red-500 hover:text-red-400 font-medium">تسجيل الخروج</button>`;

const navBtnNew = `<span className="text-sm font-semibold text-white">{discordUser.global_name || discordUser.username}</span>
                {isApproved && (
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded border border-green-500/30 ml-2">مقبول</span>
                )}
                <button onClick={logout} className="ml-2 text-xs text-red-500 hover:text-red-400 font-medium">تسجيل الخروج</button>`;

code = code.replace(navBtnOld, navBtnNew);

fs.writeFileSync('src/App.tsx', code);
