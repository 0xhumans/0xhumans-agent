import React, { useState } from 'react';
import { LayoutDashboard, Radio, Settings, Rocket, Key } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Analyzer from './components/Analyzer';
import Configuration from './components/Configuration';
import Deployment from './components/Deployment';
import { Tab } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);
  const [apiKey, setApiKey] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.DASHBOARD:
        return <Dashboard />;
      case Tab.ANALYZER:
        return <Analyzer apiKey={apiKey} />;
      case Tab.CONFIGURATION:
        return <Configuration />;
      case Tab.DEPLOYMENT:
        return <Deployment />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex bg-black text-zinc-200 selection:bg-emerald-900 selection:text-white">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-zinc-950 border-r border-zinc-900 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
        <div className="p-6 border-b border-zinc-900">
          <h1 className="text-lg font-bold text-white tracking-tight flex items-center">
            <div className="w-8 h-8 rounded bg-emerald-600 flex items-center justify-center mr-3 font-mono text-black font-bold text-xl">0x</div>
            Humans
          </h1>
          <p className="text-xs text-zinc-500 mt-1 font-mono">Protocol Observer v1.0</p>
        </div>

        <nav className="p-4 space-y-2">
          <button
            onClick={() => setActiveTab(Tab.DASHBOARD)}
            className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === Tab.DASHBOARD ? 'bg-zinc-900 text-white border border-zinc-800' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
            }`}
          >
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Mission Control
          </button>
          
          <button
            onClick={() => setActiveTab(Tab.ANALYZER)}
            className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === Tab.ANALYZER ? 'bg-zinc-900 text-white border border-zinc-800' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
            }`}
          >
            <Radio className="w-5 h-5 mr-3" />
            Signal Analyzer
          </button>

          <button
            onClick={() => setActiveTab(Tab.CONFIGURATION)}
            className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === Tab.CONFIGURATION ? 'bg-zinc-900 text-white border border-zinc-800' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
            }`}
          >
            <Settings className="w-5 h-5 mr-3" />
            Agent Config
          </button>

          <button
            onClick={() => setActiveTab(Tab.DEPLOYMENT)}
            className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === Tab.DEPLOYMENT ? 'bg-zinc-900 text-white border border-zinc-800' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
            }`}
          >
            <Rocket className="w-5 h-5 mr-3" />
            Deployment
          </button>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-zinc-900 bg-zinc-950">
          <div className="mb-2 flex items-center text-xs text-zinc-500 font-mono">
            <Key className="w-3 h-3 mr-2" />
            GEMINI API KEY
          </div>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Paste Key Here..."
            className="w-full bg-black border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-600 transition-colors"
          />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className="h-16 border-b border-zinc-900 flex items-center justify-between px-6 bg-zinc-950/80 backdrop-blur-sm z-10 md:hidden">
          <div className="font-bold text-white">0xHumans Observer</div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-zinc-400 p-2"
          >
            {isSidebarOpen ? 'Close' : 'Menu'}
          </button>
        </header>
        
        <div className="flex-1 overflow-auto p-6 md:p-8 bg-black">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;