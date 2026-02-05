import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { SymptomChecker } from './components/SymptomChecker';
import { VetFinder } from './components/VetFinder';
import { ChatAssistant } from './components/ChatAssistant';
import { NewsFeed } from './components/NewsFeed';
import { AppView } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard setView={setCurrentView} />;
      case AppView.SYMPTOM_CHECKER:
        return <SymptomChecker />;
      case AppView.VET_FINDER:
        return <VetFinder />;
      case AppView.CHAT:
        return <ChatAssistant />;
      case AppView.NEWS:
        return <NewsFeed />;
      default:
        return <Dashboard setView={setCurrentView} />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navigation currentView={currentView} setView={setCurrentView} />
      <main className="flex-1 h-screen overflow-y-auto pb-20 md:pb-0">
        {renderView()}
      </main>
    </div>
  );
}

export default App;