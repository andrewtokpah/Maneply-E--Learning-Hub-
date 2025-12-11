
import React from 'react';
import { Menu, User, BookOpen, Home, Layout, Trophy } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setView: (view: string) => void;
  user: { name: string; profileImage: string } | null;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView, user }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: <Home size={18} /> },
    { id: 'courses', label: 'Courses', icon: <BookOpen size={18} /> },
    { id: 'dashboard', label: 'Dashboard', icon: <Layout size={18} /> },
    { id: 'leaderboard', label: 'Leaderboard', icon: <Trophy size={18} /> },
  ];

  return (
    <nav className="bg-brand-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => setView('home')}>
            <div className="flex-shrink-0">
              <span className="font-bold text-2xl tracking-tight text-white">
                Maneply<span className="text-accent-gold">.</span>
              </span>
            </div>
            <div className="hidden md:block ml-2 text-xs text-gray-300 mt-1">E-Learning Hub</div>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors ${
                    currentView === item.id
                      ? 'bg-brand-800 text-white border border-brand-600'
                      : 'text-gray-300 hover:bg-brand-800 hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
              
              {/* Profile Link */}
              {user && (
                <button
                  onClick={() => setView('profile')}
                  className={`ml-4 flex items-center gap-2 pl-4 border-l border-brand-700 ${
                    currentView === 'profile' ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="text-right hidden lg:block">
                    <div className="text-sm font-semibold text-white">{user.name}</div>
                    <div className="text-xs text-accent-gold">View Profile</div>
                  </div>
                  <img 
                    src={user.profileImage} 
                    alt="Profile" 
                    className={`h-9 w-9 rounded-full border-2 object-cover ${currentView === 'profile' ? 'border-accent-gold' : 'border-transparent'}`} 
                  />
                </button>
              )}
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-brand-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-brand-700 focus:outline-none"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-800 pb-3 pt-2">
          <div className="px-2 space-y-1 sm:px-3">
             {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setView(item.id);
                    setIsOpen(false);
                  }}
                  className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left flex items-center gap-2 ${
                    currentView === item.id
                      ? 'bg-brand-900 text-white'
                      : 'text-gray-300 hover:bg-brand-700 hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setView('profile');
                  setIsOpen(false);
                }}
                className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left flex items-center gap-2 ${
                  currentView === 'profile'
                    ? 'bg-brand-900 text-white'
                    : 'text-gray-300 hover:bg-brand-700 hover:text-white'
                }`}
              >
                <User size={18} />
                My Profile
              </button>
          </div>
        </div>
      )}
    </nav>
  );
};
