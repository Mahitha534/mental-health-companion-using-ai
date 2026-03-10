import React, { useState } from 'react';
import { Session } from '@supabase/supabase-js';
import { User } from '../types';
import Navigation from './Navigation';
import Home from './pages/Home';
import About from './pages/About';
import Features from './pages/Features';
import WellnessTools from './pages/WellnessTools';
import Community from './pages/Community';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import Profile from './pages/Profile';
import ChatBot from './ChatBot';

interface DashboardProps {
  user: User | null;
  session: Session;
  onUpdateUser: (user: User) => void;
}

export type PageType = 'home' | 'about' | 'features' | 'wellness' | 'community' | 'resources' | 'contact' | 'profile';

const Dashboard: React.FC<DashboardProps> = ({ user, session, onUpdateUser }) => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [showChat, setShowChat] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home user={user} />;
      case 'about':
        return <About />;
      case 'features':
        return <Features />;
      case 'wellness':
        return <WellnessTools user={user} />;
      case 'community':
        return <Community />;
      case 'resources':
        return <Resources />;
      case 'contact':
        return <Contact />;
      case 'profile':
        return <Profile user={user} onUpdateUser={onUpdateUser} />;
      default:
        return <Home user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Navigation
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onToggleChat={() => setShowChat(!showChat)}
        showChat={showChat}
      />
      
      <main className="pt-20">
        {renderPage()}
      </main>

      {showChat && (
        <ChatBot
          user={user}
          onClose={() => setShowChat(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;