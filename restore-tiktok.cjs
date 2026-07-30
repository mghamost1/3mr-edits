const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const tiktokTrackerCode = `
function TikTokTracker({ mainHashtag }: { mainHashtag?: string }) {
  const [posts, setPosts] = React.useState<any[]>([]);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [visibleCount, setVisibleCount] = React.useState(15);
  
  React.useEffect(() => {
    const { collection, onSnapshot, query, orderBy } = require('firebase/firestore');
    const { db } = require('./lib/firebase');
    
    const q = query(collection(db, 'tiktokPosts'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot: any) => {
      const fetched: any[] = [];
      const seenUrls = new Set();
      snapshot.forEach((doc: any) => {
        const data = doc.data();
        if (!seenUrls.has(data.videoUrl)) {
           seenUrls.add(data.videoUrl);
           fetched.push({ id: doc.id, ...data });
        } else {
           // Delete duplicate from firestore
           import('firebase/firestore').then(({ deleteDoc }) => {
              deleteDoc(doc.ref).catch(console.error);
           });
        }
      });
      setPosts(fetched);
    }, (error: any) => console.log('Error fetching TikTok posts:', error));
    return () => unsubscribe();
  }, []);
  
  return (
    <section className="py-24 relative bg-neutral-900 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 font-medium tracking-wide mb-4 text-sm"
          >
            <Video size={16} />
            #تصاميم_تيك_توك
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">تصاميم التيك توك المعتمدة</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
            كل التصاميم المعتمدة اللي بتنزل على تيك توك، بتترفع هنا بشكل تلقائي.
            <br />
            {mainHashtag && (
              <span className="text-red-400 font-bold block mt-2">
                الهاشتاج المعتمد: {mainHashtag}
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500" size={20} />
            <input
              type="text"
              placeholder="ابحث باسم المصمم..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3 pr-10 pl-4 text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>
        </div>

        {posts.length === 0 ? (
           <div className="text-center py-20 bg-neutral-950/50 rounded-2xl border border-neutral-800">
             <Video size={48} className="mx-auto text-neutral-600 mb-4 opacity-50" />
             <p className="text-neutral-500 text-lg">لا توجد فيديوهات حالياً</p>
           </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {posts
              .filter(post => {
                 const searchLower = searchTerm.toLowerCase();
                 return (post.designerName || '').toLowerCase().includes(searchLower) ||
                        (post.authorName || '').toLowerCase().includes(searchLower) ||
                        (post.description || '').toLowerCase().includes(searchLower);
              })
              .slice(0, visibleCount)
              .map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 5) * 0.1 }}
                className="bg-neutral-950 border border-neutral-800 rounded-2xl p-4 flex flex-col h-[380px] group hover:border-red-500/30 transition-colors"
              >
                <div className="relative h-48 rounded-xl overflow-hidden mb-4 bg-neutral-900 border border-neutral-800">
                  {post.thumbnailUrl ? (
                     <img src={post.thumbnailUrl} alt={post.designerName} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-neutral-900 text-neutral-800">
                      <Video size={32} />
                    </div>
                  )}
                  {post.isReal && (
                    <div className="absolute top-2 right-2 bg-red-500/90 backdrop-blur text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center shadow-lg">
                      <Zap size={10} className="mr-0.5" /> حقيقي
                    </div>
                  )}
                  {!post.isReal && post.hasOwnProperty('isReal') && (
                    <div className="absolute top-2 right-2 bg-red-500/90 backdrop-blur text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center shadow-lg">
                      <X size={10} className="mr-0.5" /> فيك
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0 py-2 flex flex-col justify-between h-full">
                  <div>
                    <h4 className="text-white font-bold text-lg leading-tight mb-2 truncate">{post.designerName || post.authorName}</h4>
                    <div className="flex items-center gap-4 text-neutral-400 text-sm font-medium mb-4">
                      <div className="flex items-center gap-1">
                        <Users size={16} className="text-red-400" />
                        <span dir="ltr">{post.views?.toLocaleString('ar-EG') || '0'}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Zap size={16} className="text-red-400" />
                        <span dir="ltr">{post.likes?.toLocaleString('ar-EG') || '0'}</span>
                      </div>
                    </div>
                  </div>
                  
                  <a href={post.videoUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-auto text-center px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-medium transition-colors text-sm rounded-lg self-start">
                    شاهد الفيديو الأصلي
                  </a>
                </div>
              </motion.div>
            ))}
            
            {posts.filter(post => {
                 const searchLower = searchTerm.toLowerCase();
                 return (post.designerName || '').toLowerCase().includes(searchLower) ||
                        (post.authorName || '').toLowerCase().includes(searchLower) ||
                        (post.description || '').toLowerCase().includes(searchLower);
              }).length > visibleCount && (
              <button 
                onClick={() => setVisibleCount(prev => prev + 15)}
                className="mt-6 w-full py-4 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl transition-colors font-bold border border-neutral-700"
              >
                عرض المزيد
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
`;

code = code.replace(/export function LandingPage/, tiktokTrackerCode + '\nexport function LandingPage');

// We also need to fix `require('firebase/firestore')` inside useEffect because Vite doesn't support require(). We should import it statically at the top.
code = code.replace(
  "import { AutoTikTokSync } from './components/AutoTikTokSync';", 
  "import { AutoTikTokSync } from './components/AutoTikTokSync';\nimport { collection, onSnapshot, query, orderBy } from 'firebase/firestore';"
);
code = code.replace(
  "const { collection, onSnapshot, query, orderBy } = require('firebase/firestore');\n    const { db } = require('./lib/firebase');",
  ""
);

fs.writeFileSync('src/App.tsx', code);
