import React from 'react';
import { Heart, MessageCircle, LogOut } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { PageType } from './Dashboard';

interface NavigationProps {
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
  onToggleChat: () => void;
  showChat: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ 
  currentPage, 
  onPageChange, 
  onToggleChat, 
  showChat 
}) => {
  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const navItems = [
    { id: 'home' as PageType, label: 'Home' },
    { id: 'about' as PageType, label: 'About' },
    { id: 'features' as PageType, label: 'Features' },
    { id: 'wellness' as PageType, label: 'Wellness Tools' },
    { id: 'community' as PageType, label: 'Community' },
    { id: 'resources' as PageType, label: 'Resources' },
    { id: 'contact' as PageType, label: 'Contact' },
    { id: 'profile' as PageType, label: 'Profile' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-b border-gray-200 z-40">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Heart className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-800">MindCare AI</span>
          </div>

          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={onToggleChat}
              className={`p-2 rounded-lg transition-colors ${
                showChat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
            </button>
            <button
              onClick={handleSignOut}
              className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden border-t border-gray-200 py-2">
          <div className="grid grid-cols-4 gap-1 text-xs">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`px-2 py-2 rounded text-center transition-colors ${
                  currentPage === item.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;