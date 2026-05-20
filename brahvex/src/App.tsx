import React, { useState } from 'react';
import { LayoutDashboard, FileText, Table, MessageSquare, Calendar, Settings, Bell, Search, Sun, Moon } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`flex h-screen overflow-hidden ${darkMode ? 'dark' : ''} bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50`}>
      {/* Sidebar Navigation */}
      <aside className="w-16 flex flex-col items-center py-4 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 select-none app-region-drag">
        <div className="mb-8">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold app-region-no-drag">
            B
          </div>
        </div>

        <nav className="flex-1 flex flex-col gap-4 app-region-no-drag">
          <NavItem icon={<LayoutDashboard size={22} />} active tooltip="Dashboard" />
          <NavItem icon={<FileText size={22} />} tooltip="Documents" />
          <NavItem icon={<Table size={22} />} tooltip="Spreadsheets" />
          <NavItem icon={<MessageSquare size={22} />} tooltip="Chat" />
          <NavItem icon={<Calendar size={22} />} tooltip="Calendar" />
        </nav>

        <div className="mt-auto flex flex-col gap-4 app-region-no-drag">
          <NavItem icon={<Settings size={22} />} tooltip="Settings" />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-14 flex items-center justify-between px-6 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 app-region-drag">
          <div className="flex items-center gap-4 flex-1">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">Workspace</div>
          </div>

          <div className="flex-1 max-w-xl app-region-no-drag">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search across all apps..."
                className="w-full pl-10 pr-4 py-1.5 bg-slate-100 dark:bg-slate-700 border-none rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-200"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 flex-1 justify-end app-region-no-drag">
            <button
              onClick={toggleDarkMode}
              className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-full cursor-pointer border-2 border-white dark:border-slate-800"></div>
          </div>
        </header>

        {/* Workspace Content */}
        <div className="flex-1 overflow-auto p-6 bg-slate-50 dark:bg-slate-900">
          <div className="max-w-6xl mx-auto space-y-6">
            <div>
              <h1 className="text-2xl font-bold mb-1">Good morning</h1>
              <p className="text-slate-500 dark:text-slate-400">Here's what's happening in your workspace today.</p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <QuickActionCard icon={<FileText />} title="New Document" color="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" />
              <QuickActionCard icon={<Table />} title="New Spreadsheet" color="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" />
              <QuickActionCard icon={<MessageSquare />} title="Start Chat" color="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" />
              <QuickActionCard icon={<Calendar />} title="Schedule Meeting" color="bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" />
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4">Recent Files</h2>
              <div className="space-y-3">
                <FileRow icon={<FileText size={18} className="text-blue-500" />} name="Q3 Marketing Strategy" date="2 hours ago" />
                <FileRow icon={<Table size={18} className="text-green-500" />} name="Financial Projections FY24" date="5 hours ago" />
                <FileRow icon={<FileText size={18} className="text-blue-500" />} name="Project Alpha Requirements" date="Yesterday" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, active, tooltip }: { icon: React.ReactNode, active?: boolean, tooltip: string }) {
  return (
    <div className="group relative">
      <button className={`p-2.5 rounded-xl transition-colors ${
        active
          ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
          : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/50'
      }`}>
        {icon}
      </button>
      <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
        {tooltip}
      </div>
    </div>
  );
}

function QuickActionCard({ icon, title, color }: { icon: React.ReactNode, title: string, color: string }) {
  return (
    <button className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all text-left">
      <div className={`p-3 rounded-lg ${color}`}>
        {icon}
      </div>
      <span className="font-medium">{title}</span>
    </button>
  );
}

function FileRow({ icon, name, date }: { icon: React.ReactNode, name: string, date: string }) {
  return (
    <div className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg cursor-pointer transition-colors">
      <div className="flex items-center gap-3">
        {icon}
        <span className="font-medium text-sm">{name}</span>
      </div>
      <span className="text-xs text-slate-500 dark:text-slate-400">{date}</span>
    </div>
  );
}

export default App;
