import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Accounting from './components/Accounting';
import Visitors from './components/Visitors';
import Payments from './components/Payments';
import Documents from './components/Documents';
import NetworkStatus from './components/NetworkStatus';
import Login from './components/Login';

function Header({ toggleTheme }: { toggleTheme: () => void }) {
  const location = useLocation();
  const getTitle = () => {
    switch (location.pathname) {
      case '/accounting': return 'Accounting & Financials';
      case '/visitors': return 'Visitor Management';
      case '/payments': return 'Payments & Billing';
      case '/documents': return 'Documents Vault';
      default: return 'Overview';
    }
  };
  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-8 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-800 dark:text-white">{getTitle()}</h2>
      <div className="flex items-center gap-4">
        <NetworkStatus />
        <button onClick={toggleTheme} className="text-slate-500 hover:text-blue-600 transition-colors">Toggle Theme</button>
        <div className="text-right">
          <p className="text-xs font-semibold text-slate-900 dark:text-white">Amit Sharma</p>
          <p className="text-[10px] text-slate-500">Admin | Block A</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300"></div>
      </div>
    </header>
  );
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <BrowserRouter>
      <div className="flex h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
        <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800">
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">S</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">SocietySphere</h1>
              <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider">AI ERP v2.4</p>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            <div className="text-[11px] font-semibold text-slate-500 uppercase px-3 py-2">Management</div>
            <Link to="/" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 hover:text-white rounded-md">Dashboard</Link>
            <Link to="/accounting" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 hover:text-white rounded-md">Accounting</Link>
            <Link to="/visitors" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 hover:text-white rounded-md">Visitors</Link>
            <Link to="/payments" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 hover:text-white rounded-md">Payments</Link>
            <Link to="/documents" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 hover:text-white rounded-md">Documents</Link>
          </nav>
        </aside>
        <main className="flex-1 flex flex-col min-w-0">
          <Header toggleTheme={toggleTheme} />
          <div className="p-8 flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/accounting" element={<Accounting />} />
              <Route path="/visitors" element={<Visitors />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="/documents" element={<Documents />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}
