import React from 'react';
import { 
  GraduationCap, 
  Search, 
  Scale, 
  Calculator, 
  MessageSquareQuote, 
  BookmarkCheck, 
  Server, 
  User as UserIcon,
  Sparkles
} from 'lucide-react';
import { User } from '../services/db';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: User | null;
  savedCollegesCount: number;
  compareCollegesCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  user,
  savedCollegesCount,
  compareCollegesCount,
  searchQuery,
  setSearchQuery
}) => {
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab !== 'explore' && activeTab !== 'detail') {
      setActiveTab('explore');
    }
  };

  const navItems = [
    { id: 'explore', label: 'Explore Colleges', icon: GraduationCap },
    { id: 'compare', label: 'Compare', icon: Scale, badge: compareCollegesCount > 0 ? compareCollegesCount : null },
    { id: 'predictor', label: 'College Predictor', icon: Calculator },
    { id: 'qa', label: 'Q&A Forum', icon: MessageSquareQuote },
    { id: 'saved', label: 'Saved & Profile', icon: BookmarkCheck, badge: savedCollegesCount > 0 ? savedCollegesCount : null },
    { id: 'specs', label: 'Deployment Specs', icon: Server, special: true }
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2.5 cursor-pointer shrink-0" 
            onClick={() => setActiveTab('explore')}
          >
            <div className="bg-gradient-to-tr from-indigo-600 to-blue-600 text-white p-2.5 rounded-xl shadow-md shadow-indigo-100 flex items-center justify-center">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-700 to-blue-700 bg-clip-text text-transparent">
                EduPulse
              </span>
              <span className="hidden sm:inline-block text-xs font-semibold px-2 py-0.5 ml-2 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-200">
                MVP Pro
              </span>
            </div>
          </div>

          {/* Quick Search Bar */}
          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search colleges, exams, courses (e.g. IITB, BITS, MBA)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-100 hover:bg-slate-50 focus:bg-white text-slate-800 text-sm rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
              />
            </div>
          </form>

          {/* User Profile Badge */}
          <div className="flex items-center gap-3 shrink-0">
            <div 
              onClick={() => setActiveTab('saved')} 
              className="flex items-center gap-2 cursor-pointer pl-2 pr-3 py-1.5 rounded-full hover:bg-slate-100 transition border border-slate-200"
            >
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm shadow-xs">
                {user ? user.name.charAt(0) : <UserIcon className="w-4 h-4" />}
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-xs font-semibold text-slate-800 leading-none">{user ? user.name : 'Guest User'}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{user ? user.role : 'Sign in'}</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-slate-50 border-t border-slate-200 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-1 sm:space-x-4 py-2.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id || (activeTab === 'detail' && item.id === 'explore');
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap relative ${
                  isActive
                    ? item.special 
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'bg-indigo-600 text-white shadow-sm shadow-indigo-100'
                    : item.special
                      ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                      : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.special ? 'text-amber-700' : 'text-slate-500'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`ml-1 px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
                    isActive ? 'bg-white text-indigo-600' : 'bg-indigo-600 text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {item.special && !isActive && (
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse inline ml-1" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
