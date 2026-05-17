import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CollegeList } from './components/CollegeList';
import { CollegeDetail } from './components/CollegeDetail';
import { CompareColleges } from './components/CompareColleges';
import { PredictorTool } from './components/PredictorTool';
import { QnADiscussion } from './components/QnADiscussion';
import { AuthSaved } from './components/AuthSaved';
import { DeploymentSpecs } from './components/DeploymentSpecs';
import { User, api } from './services/db';
import { GraduationCap, Scale, Heart, Sparkles } from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('explore');
  const [selectedCollegeId, setSelectedCollegeId] = useState<string | null>(null);
  const [savedCollegeIds, setSavedCollegeIds] = useState<string[]>([]);
  const [compareCollegeIds, setCompareCollegeIds] = useState<string[]>(['col-1', 'col-3']); // pre-populate IITB & IITD for instant wow factor
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [user, setUser] = useState<User | null>(null);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  useEffect(() => {
    const initApp = async () => {
      try {
        const u = await api.getUser();
        setUser(u);
        const saved = await api.getSavedCollegeIds();
        setSavedCollegeIds(saved);
      } catch (err) {
        console.error(err);
      }
    };
    initApp();
  }, []);

  const handleSelectCollege = (id: string) => {
    setSelectedCollegeId(id);
    setActiveTab('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSave = async (id: string) => {
    try {
      const updated = await api.toggleSaveCollege(id);
      setSavedCollegeIds(updated);
      const isNowSaved = updated.includes(id);
      showToast(isNowSaved ? 'College added to your bookmarks!' : 'College removed from bookmarks.');
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleCompare = (id: string) => {
    if (compareCollegeIds.includes(id)) {
      setCompareCollegeIds(compareCollegeIds.filter(c => c !== id));
      showToast('Removed from comparison tray.');
    } else {
      if (compareCollegeIds.length >= 4) {
        showToast('You can compare a maximum of 4 colleges at once.');
        return;
      }
      setCompareCollegeIds([...compareCollegeIds, id]);
      showToast('Added to comparison tray!');
    }
  };

  const handleRemoveCompare = (id: string) => {
    setCompareCollegeIds(compareCollegeIds.filter(c => c !== id));
    showToast('Removed from comparison.');
  };

  const handleAddCompare = (id: string) => {
    if (compareCollegeIds.includes(id)) return;
    if (compareCollegeIds.length >= 4) {
      showToast('Maximum 4 colleges allowed.');
      return;
    }
    setCompareCollegeIds([...compareCollegeIds, id]);
    showToast('College added to comparison.');
  };

  const handleClearCompare = () => {
    setCompareCollegeIds([]);
    showToast('Comparison tray cleared.');
  };

  const handleLoadComparison = (collegeIds: string[]) => {
    setCompareCollegeIds(collegeIds);
    setActiveTab('compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Loaded saved comparison table!');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white pb-20 sm:pb-0">
      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'detail') setSelectedCollegeId(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        user={user}
        savedCollegesCount={savedCollegeIds.length}
        compareCollegesCount={compareCollegeIds.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'explore' && (
          <CollegeList
            onSelectCollege={handleSelectCollege}
            savedCollegeIds={savedCollegeIds}
            onToggleSave={handleToggleSave}
            compareCollegeIds={compareCollegeIds}
            onToggleCompare={handleToggleCompare}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onGoToCompare={() => {
              setActiveTab('compare');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'detail' && selectedCollegeId && (
          <CollegeDetail
            collegeId={selectedCollegeId}
            onBack={() => {
              setActiveTab('explore');
              setSelectedCollegeId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            savedCollegeIds={savedCollegeIds}
            onToggleSave={handleToggleSave}
            compareCollegeIds={compareCollegeIds}
            onToggleCompare={handleToggleCompare}
          />
        )}

        {activeTab === 'compare' && (
          <CompareColleges
            compareCollegeIds={compareCollegeIds}
            onRemoveCompare={handleRemoveCompare}
            onAddCompare={handleAddCompare}
            onClearCompare={handleClearCompare}
            onSelectCollege={handleSelectCollege}
          />
        )}

        {activeTab === 'predictor' && (
          <PredictorTool
            onSelectCollege={handleSelectCollege}
          />
        )}

        {activeTab === 'qa' && (
          <QnADiscussion />
        )}

        {activeTab === 'saved' && (
          <AuthSaved
            onSelectCollege={handleSelectCollege}
            savedCollegeIds={savedCollegeIds}
            onToggleSave={handleToggleSave}
            onLoadComparison={handleLoadComparison}
            user={user}
            setUser={setUser}
          />
        )}

        {activeTab === 'specs' && (
          <DeploymentSpecs />
        )}
      </main>

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-24 sm:bottom-8 right-4 sm:right-8 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-fade-in">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Sticky Bottom Comparison Tray for Desktop & Mobile */}
      {compareCollegeIds.length > 0 && activeTab !== 'compare' && (
        <div className="fixed bottom-0 left-0 right-0 bg-slate-900 text-white border-t border-slate-800 z-40 px-4 py-3 shadow-2xl backdrop-blur-lg bg-slate-900/95">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 overflow-x-auto scrollbar-none py-1">
              <div className="flex items-center gap-1.5 font-extrabold text-amber-400 text-xs shrink-0 uppercase tracking-wider bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
                <Scale className="w-3.5 h-3.5" /> Compare ({compareCollegeIds.length}/4)
              </div>
              {compareCollegeIds.map(id => (
                <span key={id} className="bg-slate-800 px-3 py-1 rounded-xl text-xs font-semibold text-slate-200 flex items-center gap-1 shrink-0 border border-slate-700">
                  <span>{id}</span>
                  <button 
                    onClick={() => handleRemoveCompare(id)}
                    className="text-slate-400 hover:text-white ml-1 font-bold"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  setActiveTab('compare');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-extrabold transition shadow-lg whitespace-nowrap flex items-center gap-1"
              >
                <span>Compare Now</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16 py-12 text-slate-600 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="bg-indigo-600 text-white p-2 rounded-lg shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="font-bold text-base text-slate-900">EduPulse Pro</span>
          </div>

          <p className="text-center md:text-left max-w-md leading-relaxed text-slate-500">
            A production-grade MVP inspired by Careers360 and Collegedunia. Designed for aspirants seeking verified cutoff ranks, authentic student reviews, and side-by-side decision analytics.
          </p>

          <div className="flex items-center gap-1 font-semibold text-slate-700">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>React 19 & Tailwind CSS</span>
          </div>
        </div>
      </footer>

    </div>
  );
};
