import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Zap, X, Send, Image as ImageIcon, Video, CheckCircle, Clock } from 'lucide-react';
import { collection, addDoc, query, where, getDocs, onSnapshot, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useDiscordAuth } from '../hooks/useDiscordAuth';
import { useSettings } from '../hooks/useSettings';

export default function DesignerApplicationPage() {
  const { settings } = useSettings();
  const { discordUser, login } = useDiscordAuth(settings?.discordClientId);
  const [joinStatus, setJoinStatus] = useState<'none' | 'pending' | 'approved' | 'rejected'>('none');
  const [requestId, setRequestId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState<string | null>(null);
  const [adminMessage, setAdminMessage] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [designType, setDesignType] = useState('both');
  const [phone, setPhone] = useState('');
  const [sampleLink, setSampleLink] = useState('');
  const [tiktokLink, setTiktokLink] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (discordUser) {
      const q = query(collection(db, 'joinRequests'), where('discordId', '==', discordUser.id));
      getDocs(q).then((snapshot) => {
        if (!snapshot.empty) {
          const reqDoc = snapshot.docs[0];
          setRequestId(reqDoc.id);
          setJoinStatus(reqDoc.data().status as any);
          setRejectionReason(reqDoc.data().rejectionReason || null);
          setAdminMessage(reqDoc.data().adminMessage || null);
        }
      });
    }
  }, [discordUser]);

  useEffect(() => {
    if (requestId) {
       const unsubLocal = onSnapshot(doc(db, 'joinRequests', requestId), (docSnap) => {
          if (docSnap.exists()) {
             setJoinStatus(docSnap.data().status as any);
             setRejectionReason(docSnap.data().rejectionReason || null);
             setAdminMessage(docSnap.data().adminMessage || null);
          }
       });
       return () => unsubLocal();
    }
  }, [requestId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!discordUser) return;
    
    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, 'joinRequests'), {
        discordId: discordUser.id,
        discordUsername: discordUser.username,
        discordAvatar: discordUser.avatar,
        name,
        age,
        designType,
        phone,
        sampleLink,
        tiktokLink,
        status: 'pending',
        createdAt: new Date().toISOString()
      });
      setRequestId(docRef.id);
      setJoinStatus('pending');
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting application:', error);
      alert("حدث خطأ أثناء إرسال الطلب. حاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 font-sans selection:bg-red-500/30 selection:text-white" dir="rtl">
      {/* Navbar for back button */}
      <nav className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-md border-b border-red-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 text-red-500 hover:text-red-400 font-bold transition-colors">
              <ArrowRight size={20} />
              العودة للرئيسية
            </Link>
            <div className="text-xl font-black text-red-500 tracking-wider">تقديم كـ مصمم</div>
          </div>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto min-h-screen flex flex-col">
        
        {joinStatus === 'approved' ? (
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-neutral-900/80 border border-red-500/30 rounded-3xl p-10 text-center flex flex-col items-center justify-center my-auto shadow-[0_0_30px_rgba(239,68,68,0.2)]"
           >
             <CheckCircle size={80} className="text-red-500 mb-6 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
             <h2 className="text-4xl font-black text-red-500 mb-4">تم القبول</h2>
             <p className="text-neutral-300 text-lg">أهلاً بيك في فريق المصممين، تم قبول طلبك بنجاح!</p>
           </motion.div>
        ) : joinStatus === 'pending' ? (
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-neutral-900/80 border border-yellow-500/30 rounded-3xl p-10 text-center flex flex-col items-center justify-center my-auto"
           >
             <Clock size={80} className="text-yellow-500 mb-6" />
             <h2 className="text-4xl font-black text-yellow-500 mb-4">طلبك قيد المراجعة</h2>
             <p className="text-neutral-300 text-lg mb-4">راجعنا طلبك وهنرد عليك في أقرب وقت.</p>
             {adminMessage && (
               <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-4 w-full text-blue-200 mt-4">
                 <p className="font-bold mb-2 flex items-center justify-center gap-2 text-blue-400">
                    <MessageSquare size={18} /> رسالة من الإدارة:
                 </p>
                 <p className="whitespace-pre-wrap leading-relaxed">{adminMessage}</p>
               </div>
             )}
           </motion.div>
        ) : joinStatus === 'rejected' ? (
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-neutral-900/80 border border-neutral-700 rounded-3xl p-10 text-center flex flex-col items-center justify-center my-auto"
           >
             <X size={80} className="text-red-500 mb-6" />
             <h2 className="text-4xl font-black text-white mb-4">تم رفض الطلب</h2>
             <p className="text-neutral-400 text-lg mb-4">للأسف لم يتم قبول طلبك هذه المرة. يمكنك المحاولة لاحقاً بعد تطوير مهاراتك.</p>
             {rejectionReason && (
               <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4 mb-8 text-red-200">
                 <p className="font-bold mb-1">سبب الرفض:</p>
                 <p>{rejectionReason}</p>
               </div>
             )}
             <button
               onClick={() => {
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
               }}
               className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-xl transition-colors"
             >
               تقديم طلب من جديد
             </button>
           </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full bg-neutral-900/50 border border-red-900/30 p-6 sm:p-10 rounded-3xl backdrop-blur-sm relative overflow-hidden my-auto"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
            
            <div className="text-center mb-10">
              <h1 className="text-3xl sm:text-5xl font-black text-white mb-4 flex items-center justify-center gap-3">
                <Zap className="text-red-500" size={36} />
                تقديم طلب مصمم
              </h1>
              <p className="text-neutral-400 text-lg">
                انضم لأقوى مجتمع مصممين. املأ البيانات التالية وسنقوم بمراجعة طلبك.
              </p>
            </div>

            {submitted ? (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} className="text-red-500" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">تم استلام طلبك يا مبدع!</h4>
                <p className="text-neutral-400">راجعنا طلبك وهنرد عليك في أقرب وقت.</p>
              </div>
            ) : !discordUser ? (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageSquare size={40} className="text-indigo-400" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-4">تسجيل الدخول مطلوب</h4>
                <p className="text-neutral-400 mb-8">لازم تسجل دخول بالديسكورد الأول عشان تقدر تبعت طلب الانضمام.</p>
                <button 
                  onClick={login}
                  className="bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold py-3 px-8 rounded-xl transition-colors flex items-center gap-2 mx-auto"
                >
                  <MessageSquare size={20} />
                  تسجيل الدخول بالديسكورد
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-neutral-300 mb-2">الاسم الثلاثي</label>
                  <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="اكتب اسمك الثلاثي..." />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-neutral-300 mb-2">العمر</label>
                    <input type="number" required min="12" max="60" value={age} onChange={e => setAge(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="عمرك كام؟" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-neutral-300 mb-2">رقم الواتساب (اختياري)</label>
                    <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="+20..." />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-neutral-300 mb-2">نوع التصميم</label>
                  <div className="grid grid-cols-3 gap-3">
                    <button type="button" onClick={() => setDesignType('video')} className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-colors ${designType === 'video' ? 'bg-red-500/20 border-red-500 text-white' : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'}`}>
                      <Video size={24} />
                      <span className="text-sm font-bold">فيديو</span>
                    </button>
                    <button type="button" onClick={() => setDesignType('image')} className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-colors ${designType === 'image' ? 'bg-red-500/20 border-red-500 text-white' : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'}`}>
                      <ImageIcon size={24} />
                      <span className="text-sm font-bold">صور</span>
                    </button>
                    <button type="button" onClick={() => setDesignType('both')} className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-colors ${designType === 'both' ? 'bg-red-500/20 border-red-500 text-white' : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'}`}>
                      <Zap size={24} />
                      <span className="text-sm font-bold">الاثنين</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-neutral-300 mb-2">رابط نموذج من أعمالك (أهم حاجة)</label>
                  <input type="url" required value={sampleLink} onChange={e => setSampleLink(e.target.value)} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="https://..." />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-neutral-300 mb-2">رابط حسابك على تيك توك</label>
                  <input type="url" required value={tiktokLink} onChange={e => setTiktokLink(e.target.value)} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="https://tiktok.com/@..." />
                </div>

                <button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 mt-8 disabled:opacity-50">
                  {loading ? 'جاري الإرسال...' : (
                    <>
                      <Send size={20} />
                      إرسال الطلب
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
