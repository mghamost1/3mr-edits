const fs = require('fs');
let code = fs.readFileSync('src/AdminDashboard.tsx', 'utf-8');

// Replace the sidebar and flex layout with a top navigation layout
code = code.replace(
  /<div className="min-h-screen flex bg-neutral-950 text-white" dir="rtl">[\s\S]*?\{\/\* Main Content \*\/}/,
  '<div className="min-h-screen bg-neutral-950 text-white" dir="rtl">\n      {/* Top Navigation */}\n      <div className="bg-neutral-900 border-b border-neutral-800 p-4 sticky top-0 z-50 overflow-x-auto">\n         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">\n            <h2 className="font-bold text-xl flex items-center gap-2 text-white shrink-0">لوحة التحكم</h2>\n            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">\n               {[\'requests\', \'settings\', \'tiktok\', \'designers\', \'video_analysis\', \'hashtag_designers\', \'staff\', \'top3_designers\'].map((tab) => (\n                  <button key={tab} onClick={() => setActiveTab(tab as any)} className={`px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${activeTab === tab ? \'bg-red-500 text-white font-bold\' : \'bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700\'}`}>\n                     {tab === \'requests\' && \'الطلبات\'}\n                     {tab === \'settings\' && \'الإعدادات\'}\n                     {tab === \'tiktok\' && \'تيك توك\'}\n                     {tab === \'designers\' && \'أفضل 10\'}\n                     {tab === \'video_analysis\' && \'التحليل\'}\n                     {tab === \'hashtag_designers\' && \'الهاشتاج\'}\n                     {tab === \'staff\' && \'الفريق\'}\n                     {tab === \'top3_designers\' && \'أفضل 3\'}\n                  </button>\n               ))}\n               <button onClick={handleLogout} className="px-4 py-2 bg-red-600/20 text-red-500 rounded-lg hover:bg-red-600/30 text-sm font-bold ml-2 whitespace-nowrap">خروج</button>\n            </div>\n         </div>\n      </div>\n      \n      {/* Main Content */}'
);

// We need to change the Main Content div wrapper class since we removed flex layout
code = code.replace(
  /<div className="flex-1 md:mr-64 p-4 md:p-8 overflow-y-auto h-screen">/,
  '<div className="max-w-7xl mx-auto p-4 md:p-8">'
);

// Also remove the mobile hamburger button code which was inside Main Content
code = code.replace(
  /<div className="flex justify-between items-center mb-8 md:hidden">[\s\S]*?<\/div>/,
  ''
);

fs.writeFileSync('src/AdminDashboard.tsx', code);
