const fs = require('fs');

const code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

// Find where TiktokTab starts
const tiktokTabIndex = code.indexOf('function TiktokTab');
const tiktokAndBeyond = code.substring(tiktokTabIndex);

// Find the designers tab logic (handleEdit to the end of the return statement)
const handleEditIndex = code.indexOf('const handleEdit = (d: any) => {');
const endOfReturnIndex = tiktokTabIndex;

const designersTabLogic = code.substring(handleEditIndex, endOfReturnIndex);

const newAdminDashboard = `
import React, { useState, useEffect } from 'react';
import { PenTool, X, Send, Image as ImageIcon, Video, Layers, Users, Zap, Star, TrendingUp, Play, MessageCircle, MessageSquare, CheckCircle, Clock, Search, Download, AlertTriangle, Instagram, Youtube, Facebook, Menu, Edit2, Trash2, Save, Plus } from 'lucide-react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc, addDoc, serverTimestamp, getDocs, where } from 'firebase/firestore';
import { db } from './lib/firebase';
import { useSettings } from './hooks/useSettings';
import { Top3DesignersTab } from './components/Top3DesignersTab';

interface JoinRequest {
  id: string;
  name: string;
  age: string;
  phone: string;
  portfolio: string;
  experience: string;
  reason: string;
  status: string;
  createdAt: any;
  image?: string;
}

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'requests' | 'settings' | 'tiktok' | 'designers' | 'video_analysis' | 'hashtag_designers' | 'staff' | 'top3_designers' | 'website_code_fix'>('requests');
  
  const { settings, saveSettings, isLoaded } = useSettings();
  const [formSettings, setFormSettings] = useState(settings);
  const [isSaved, setIsSaved] = useState(false);
  const [user, setUser] = useState<{ email: string; name?: string } | null>(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [requests, setRequests] = useState<JoinRequest[]>([]);
  const [tiktokPosts, setTiktokPosts] = useState<any[]>([]);
  const [designers, setDesigners] = useState<any[]>([]);
  const [siteVisits, setSiteVisits] = useState(0);

  const [staffList, setStaffList] = useState<any[]>([]);
  const [adminLogs, setAdminLogs] = useState<any[]>([]);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isCheckingRole, setIsCheckingRole] = useState(true);
  const [editingStaff, setEditingStaff] = useState<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('adminUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setUserRole(null);
      setIsCheckingRole(false);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      setFormSettings(settings);
    }
  }, [isLoaded, settings]);

  useEffect(() => {
    if (!user) return;
    
    // Check role
    const checkRole = async () => {
      if (user.email === 'mohamed55tin@gmail.com') {
        setUserRole('مدير الموقع');
        setIsCheckingRole(false);
      } else {
        const q = query(collection(db, 'staff'), where('email', '==', user.email));
        const snap = await getDocs(q);
        if (!snap.empty) {
          setUserRole(snap.docs[0].data().role);
        }
        setIsCheckingRole(false);
      }
    };
    checkRole();

    const qReq = query(collection(db, 'joinRequests'), orderBy('createdAt', 'desc'));
    const unsubReq = onSnapshot(qReq, (snap) => {
      const items: any[] = [];
      snap.forEach(doc => items.push({ id: doc.id, ...doc.data() }));
      setRequests(items);
    }, (error) => console.log("Req error", error));

    const qTT = query(collection(db, 'tiktokPosts'), orderBy('createdAt', 'desc'));
    const unsubTT = onSnapshot(qTT, (snap) => {
      const items: any[] = [];
      snap.forEach(doc => items.push({ id: doc.id, ...doc.data() }));
      setTiktokPosts(items);
    }, (error) => console.log("TT error", error));

    const unsubDes = onSnapshot(collection(db, 'designers'), (snap) => {
      const items: any[] = [];
      snap.forEach(doc => items.push({ id: doc.id, ...doc.data() }));
      setDesigners(items);
    }, (error) => console.log("Des error", error));

    const unsubVisits = onSnapshot(doc(db, 'stats', 'visits'), (docSnap) => {
      if (docSnap.exists()) {
        setSiteVisits(docSnap.data().views || 0);
      }
    });

    const unsubStaff = onSnapshot(collection(db, 'staff'), (snap) => {
        const items: any[] = [];
        snap.forEach(doc => items.push({ id: doc.id, ...doc.data() }));
        setStaffList(items);
    });

    const unsubLogs = onSnapshot(query(collection(db, 'adminLogs'), orderBy('loginAt', 'desc')), (snap) => {
        const items: any[] = [];
        snap.forEach(doc => items.push({ id: doc.id, ...doc.data() }));
        setAdminLogs(items);
    });

    return () => {
      unsubReq();
      unsubTT();
      unsubDes();
      unsubVisits();
      unsubStaff();
      unsubLogs();
    };
  }, [user]);

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoginError('');
    if (!loginEmail || !loginPassword) {
       setLoginError('الرجاء إدخال الإيميل والباسورد');
       return;
    }
    
    let loggedInUser = null;
    if (loginEmail === 'mohamed55tin@gmail.com' && loginPassword === 'admin123') {
       loggedInUser = { email: loginEmail };
    } else {
      try {
        const q = query(collection(db, 'staff'), where('email', '==', loginEmail), where('password', '==', loginPassword));
        const snap = await getDocs(q);
        if (!snap.empty) {
           loggedInUser = { email: loginEmail };
        } else {
           setLoginError('الإيميل أو الباسورد غلط');
           return;
        }
      } catch (error) {
        console.error("Login failed", error);
        setLoginError('حصل مشكلة في تسجيل الدخول');
        return;
      }
    }

    if (loggedInUser) {
       setUser(loggedInUser);
       localStorage.setItem('adminUser', JSON.stringify(loggedInUser));
       try {
         const docRef = await addDoc(collection(db, 'adminLogs'), {
           email: loggedInUser.email,
           loginAt: serverTimestamp(),
           logoutAt: null
         });
         localStorage.setItem('adminSessionId', docRef.id);
       } catch (err) {
         console.error('Failed to log admin session', err);
       }
    }
  };

  const handleLogout = async () => {
    const sessionId = localStorage.getItem('adminSessionId');
    if (sessionId) {
      try {
        await updateDoc(doc(db, 'adminLogs', sessionId), {
          logoutAt: serverTimestamp()
        });
        localStorage.removeItem('adminSessionId');
      } catch (err) {
        console.error('Failed to update log', err);
      }
    }
    setUser(null);
    setUserRole(null);
    localStorage.removeItem('adminUser');
  };

  const updateRequestStatus = async (request: JoinRequest, status: 'approved' | 'rejected') => {
    try {
      await updateDoc(doc(db, 'joinRequests', request.id), { status });
      if (status === 'approved') {
        alert('تم الموافقة على الطلب بنجاح');
      }
    } catch (e) {
      console.error(e);
      alert('حصل مشكلة أثناء تحديث الطلب');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    setFormSettings({ ...formSettings, [e.target.name]: value });
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("الرجاء تسجيل الدخول أولاً لحفظ البيانات");
      return;
    }
    
    const payloadString = JSON.stringify(formSettings);
    if (payloadString.length > 1000000) {
       alert("حجم البيانات كبير جداً (أكثر من 1 ميجابايت). يرجى تقليل حجم الصور أو استخدام روابط بدل الملفات للموسيقى.");
       return;
    }

    try {
       const docRef = doc(db, 'settings', 'main');
       const { setDoc } = await import('firebase/firestore');
       await setDoc(docRef, formSettings);
       setIsSaved(true);
       setTimeout(() => setIsSaved(false), 3000);
    } catch (err: any) {
       alert("خطأ أثناء الحفظ: " + err.message);
    }
  };

  if (isCheckingRole) {
    return <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">جاري التحقق...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white" dir="rtl">
        <form onSubmit={handleLogin} className="bg-neutral-900 p-8 rounded-xl w-full max-w-sm space-y-4">
          <h2 className="text-2xl font-bold text-center">تسجيل الدخول للإدارة</h2>
          {loginError && <div className="text-red-500 text-sm text-center">{loginError}</div>}
          <input type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="الإيميل" className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-white" />
          <input type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} placeholder="الباسورد" className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-white" />
          <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold p-3 rounded-lg">دخول</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-neutral-950 text-white" dir="rtl">
      {/* Sidebar */}
      <div className={\`fixed inset-y-0 right-0 z-50 w-64 bg-neutral-900 border-l border-neutral-800 transform \${sidebarOpen ? 'translate-x-0' : 'translate-x-full'} md:translate-x-0 transition-transform duration-300 flex flex-col\`}>
        <div className="p-6 border-b border-neutral-800 flex justify-between items-center">
          <h2 className="font-bold text-xl">لوحة التحكم</h2>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden"><X size={20} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {['requests', 'settings', 'tiktok', 'designers', 'video_analysis', 'hashtag_designers', 'staff', 'top3_designers'].map((tab) => (
             <button key={tab} onClick={() => { setActiveTab(tab as any); setSidebarOpen(false); }} className={\`w-full text-right p-3 rounded-xl flex items-center gap-3 \${activeTab === tab ? 'bg-red-500/10 text-red-500' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}\`}>
                {tab === 'requests' && 'طلبات الانضمام'}
                {tab === 'settings' && 'الإعدادات'}
                {tab === 'tiktok' && 'إدارة تيك توك'}
                {tab === 'designers' && 'المصممين (أحسن 10)'}
                {tab === 'video_analysis' && 'تحليل الفيديوهات'}
                {tab === 'hashtag_designers' && 'مصممين الهاشتاج'}
                {tab === 'staff' && 'الفريق'}
                {tab === 'top3_designers' && 'أفضل 3 مصممين'}
             </button>
          ))}
        </div>
        <button onClick={handleLogout} className="m-4 p-3 bg-red-600/10 text-red-500 rounded-xl hover:bg-red-600/20">تسجيل خروج</button>
      </div>

      {/* Main Content */}
      <div className="flex-1 md:mr-64 p-4 md:p-8 overflow-y-auto h-screen">
        <div className="flex justify-between items-center mb-8 md:hidden">
          <h1 className="text-xl font-bold">لوحة التحكم</h1>
          <button onClick={() => setSidebarOpen(true)} className="text-white"><Menu size={24} /></button>
        </div>

        {activeTab === 'requests' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">طلبات الانضمام ({requests.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {requests.map(req => (
                <div key={req.id} className="bg-neutral-900 border border-neutral-800 p-4 rounded-xl">
                  <h3 className="font-bold text-lg mb-2">{req.name}</h3>
                  <p className="text-sm text-neutral-400 mb-1">السن: {req.age}</p>
                  <p className="text-sm text-neutral-400 mb-1">رقم الهاتف: {req.phone}</p>
                  <p className="text-sm text-neutral-400 mb-1">الخبرة: {req.experience}</p>
                  {req.portfolio && <a href={req.portfolio} target="_blank" rel="noreferrer" className="text-red-500 text-sm block mb-1">رابط معرض الأعمال</a>}
                  <p className="text-sm text-neutral-300 mt-2 p-2 bg-neutral-950 rounded-lg">{req.reason}</p>
                  <p className="text-xs text-neutral-500 mt-2">الحالة: {req.status}</p>
                  <div className="flex gap-2 mt-4">
                     <button onClick={() => updateRequestStatus(req, 'approved')} className="flex-1 bg-green-600/20 text-green-500 py-2 rounded-lg text-sm hover:bg-green-600/30">موافقة</button>
                     <button onClick={() => updateRequestStatus(req, 'rejected')} className="flex-1 bg-red-600/20 text-red-500 py-2 rounded-lg text-sm hover:bg-red-600/30">رفض</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">الإعدادات</h2>
            <form onSubmit={handleSaveSettings} className="space-y-6">
               <div className="space-y-4">
                  <label className="block text-sm font-medium text-neutral-300 mb-1">رابط تيك توك</label>
                  <input type="url" name="tiktokLink" value={formSettings.tiktokLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 p-3 rounded-lg text-white" />

                  <label className="block text-sm font-medium text-neutral-300 mb-1">رابط يوتيوب</label>
                  <input type="url" name="youtubeLink" value={formSettings.youtubeLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 p-3 rounded-lg text-white" />

                  <label className="block text-sm font-medium text-neutral-300 mb-1">رابط فيسبوك</label>
                  <input type="url" name="facebookLink" value={formSettings.facebookLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 p-3 rounded-lg text-white" />
                  
                  <label className="block text-sm font-medium text-neutral-300 mb-1">رابط انستجرام</label>
                  <input type="url" name="instagramLink" value={formSettings.instagramLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 p-3 rounded-lg text-white" />

                  <label className="block text-sm font-medium text-neutral-300 mb-1">رابط ديسكورد</label>
                  <input type="url" name="discordLink" value={formSettings.discordLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 p-3 rounded-lg text-white" />

                  <label className="block text-sm font-medium text-neutral-300 mb-1">رابط واتساب</label>
                  <input type="url" name="whatsappLink" value={formSettings.whatsappLink || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 p-3 rounded-lg text-white" />
                  
                  <label className="block text-sm font-medium text-neutral-300 mb-1">موسيقى الموقع (رابط يوتيوب أو MP3)</label>
                  <input type="url" name="siteAudio" value={formSettings.siteAudio || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 p-3 rounded-lg text-white" />

                  {formSettings.siteAudio && (
                     <div className="mt-2">
                       {formSettings.siteAudio.includes('youtube.com') || formSettings.siteAudio.includes('youtu.be') ? (
                         <div className="bg-neutral-800 p-3 rounded-lg text-sm text-neutral-300">تم اختيار مقطع يوتيوب. (المعاينة غير متاحة هنا)</div>
                       ) : (
                         <audio src={formSettings.siteAudio} controls className="w-full h-10" />
                       )}
                     </div>
                  )}

                  <label className="block text-sm font-medium text-neutral-300 mb-1">هاشتاج تيك توك</label>
                  <input type="text" name="mainHashtag" value={formSettings.mainHashtag || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 p-3 rounded-lg text-white" />
                  
                  <label className="block text-sm font-medium text-neutral-300 mb-1">رابط لوجو الإدارة (يستحسن رفع صوره أو وضع رابط)</label>
                  <input type="url" name="adminLogo" value={formSettings.adminLogo || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 p-3 rounded-lg text-white" />

                  <label className="block text-sm font-medium text-neutral-300 mb-1">رابط صورة الخلفية الأساسية</label>
                  <input type="url" name="heroBackground" value={formSettings.heroBackground || ''} onChange={handleChange} dir="ltr" className="w-full bg-neutral-950 border border-neutral-800 p-3 rounded-lg text-white" />
               </div>
               <button type="submit" className="bg-red-600 text-white font-bold py-3 px-6 rounded-lg">حفظ التغييرات</button>
               {isSaved && <span className="text-green-500 mr-4">تم الحفظ بنجاح</span>}
            </form>
          </div>
        )}

        {activeTab === 'tiktok' && <TiktokTab posts={tiktokPosts} />}
        {activeTab === 'designers' && <DesignersTab designers={designers} />}
        {activeTab === 'video_analysis' && <VideoAnalysisTab posts={tiktokPosts} />}
        {activeTab === 'hashtag_designers' && <DesignersAnalyticsTab posts={tiktokPosts} />}
        {activeTab === 'top3_designers' && <Top3DesignersTab />}
        
        {activeTab === 'staff' && (
           <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4">الفريق</h2>
              <p className="text-neutral-400">إدارة الفريق (هذه الميزة يمكن تطويرها لاحقاً).</p>
           </div>
        )}
      </div>
    </div>
  );
}

function DesignersTab({ designers }: { designers: any[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', role: '', specialty: '', description: '', bestVideoUrl: '', image: '' });
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingId) {
        await updateDoc(doc(db, 'designers', editingId), formData);
      } else {
        await addDoc(collection(db, 'designers'), {
          ...formData,
          createdAt: serverTimestamp()
        });
      }
      setFormData({ name: '', role: '', specialty: '', description: '', bestVideoUrl: '', image: '' });
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert('حدث خطأ');
    }
    setSubmitting(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('متأكد؟')) return;
    try {
      await deleteDoc(doc(db, 'designers', id));
    } catch (err) {
      console.error(err);
    }
  };

  ${designersTabLogic.trim()}
}

${tiktokAndBeyond}
`;

fs.writeFileSync('src/AdminDashboard.tsx', newAdminDashboard);
