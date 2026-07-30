const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

const sidebarCode = `<div className="min-h-screen flex bg-neutral-950 text-white" dir="rtl">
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
        </div>`;

code = code.replace(
  /<div className="min-h-screen bg-neutral-950 text-white" dir="rtl">[\s\S]*?\{\/\* Main Content \*\/}\s*<div className="max-w-7xl mx-auto p-4 md:p-8">/,
  sidebarCode
);

fs.writeFileSync('src/AdminDashboard.tsx', code);
