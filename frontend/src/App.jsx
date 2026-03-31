import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Activity, Apple, UserCircle, MessageSquare, LayoutDashboard } from 'lucide-react';
import Dashboard from './views/Dashboard';
import Analysis from './views/Analysis';
import Chat from './views/Chat';
import Profile from './views/Profile';

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-primary-100 selection:text-primary-900">
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white shadow-sm">
              <Activity size={20} />
            </div>
            <span className="font-bold text-lg text-slate-800 tracking-tight hidden sm:block">Mind & Body AI</span>
          </NavLink>
          <nav className="flex items-center gap-1 sm:gap-4">
            <NavLink to="/" className={({isActive}) => `px-3 py-2 flex items-center gap-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-100'}`}>
              <LayoutDashboard size={18} /> <span className="hidden sm:inline">Dashboard</span>
            </NavLink>
            <NavLink to="/analyze" className={({isActive}) => `px-3 py-2 flex items-center gap-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-100'}`}>
              <Apple size={18} /> <span className="hidden sm:inline">Analysis</span>
            </NavLink>
            <NavLink to="/chat" className={({isActive}) => `px-3 py-2 flex items-center gap-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-100'}`}>
              <MessageSquare size={18} /> <span className="hidden sm:inline">AI Chat</span>
            </NavLink>
            <NavLink to="/profile" className={({isActive}) => `px-3 py-2 flex items-center gap-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-100'}`}>
              <UserCircle size={18} /> <span className="hidden sm:inline">Profile</span>
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="pt-24 pb-16 px-4 sm:px-6 max-w-5xl mx-auto">
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/analyze" element={<Analysis />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </Router>
  );
}
