import React, { useState, useEffect } from 'react';
import { 
  User as UserIcon, 
  BookmarkCheck, 
  Scale, 
  Trash2, 
  ArrowRight, 
  Building2, 
  CheckCircle2, 
  Save,
  MapPin,
  Star
} from 'lucide-react';
import { User, College, SavedComparison, api } from '../services/db';

interface AuthSavedProps {
  onSelectCollege: (id: string) => void;
  savedCollegeIds: string[];
  onToggleSave: (id: string) => void;
  onLoadComparison: (collegeIds: string[]) => void;
  user: User | null;
  setUser: (u: User) => void;
}

export const AuthSaved: React.FC<AuthSavedProps> = ({
  onSelectCollege,
  savedCollegeIds,
  onToggleSave,
  onLoadComparison,
  user,
  setUser
}) => {
  const [savedColleges, setSavedColleges] = useState<College[]>([]);
  const [savedComparisons, setSavedComparisons] = useState<SavedComparison[]>([]);
  const [loading, setLoading] = useState(true);

  // Profile Edit State
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [editRole, setEditRole] = useState<User['role']>(user?.role || 'Student');
  const [editExamPrep, setEditExamPrep] = useState(user?.examPrep || '');
  const [editYear, setEditYear] = useState<number>(user?.targetYear || 2026);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState(false);

  useEffect(() => {
    const fetchSavedData = async () => {
      setLoading(true);
      try {
        const cols = await api.getCollegesByIds(savedCollegeIds);
        setSavedColleges(cols);
        const comps = await api.getSavedComparisons();
        setSavedComparisons(comps);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedData();
  }, [savedCollegeIds]);

  // Sync state if user prop changes
  useEffect(() => {
    if (user) {
      setEditName(user.name);
      setEditEmail(user.email);
      setEditRole(user.role);
      setEditExamPrep(user.examPrep);
      setEditYear(user.targetYear);
    }
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const updated = await api.updateUser({
        name: editName,
        email: editEmail,
        role: editRole,
        examPrep: editExamPrep,
        targetYear: editYear
      });
      setUser(updated);
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleDeleteComparison = async (id: string) => {
    try {
      const remaining = await api.deleteSavedComparison(id);
      setSavedComparisons(remaining);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSimulateLoginSwitch = async (role: User['role'], name: string, exam: string) => {
    setSavingProfile(true);
    try {
      const updated = await api.updateUser({
        name,
        email: `${name.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
        role,
        examPrep: exam,
        targetYear: 2026
      });
      setUser(updated);
      setEditName(updated.name);
      setEditEmail(updated.email);
      setEditRole(updated.role);
      setEditExamPrep(updated.examPrep);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white mb-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold mb-3">
            <UserIcon className="w-3.5 h-3.5" /> User Session & Cloud Storage
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Auth & Saved Items
          </h1>
          <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
            Manage your simulated user session, update your competitive exam preferences, and access your bookmarked colleges and saved comparison tables.
          </p>
        </div>

        {/* Quick Account Switcher */}
        <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/20 space-y-2">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Simulate Account Switch</div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleSimulateLoginSwitch('Student', 'Aryan Kumar', 'JEE Main & Advanced')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${user?.name === 'Aryan Kumar' ? 'bg-amber-500 text-white shadow-xs' : 'bg-white/20 hover:bg-white/30 text-white'}`}
            >
              Aryan (JEE)
            </button>
            <button
              onClick={() => handleSimulateLoginSwitch('Aspirant', 'Dr. Sneha Rao', 'NEET UG')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${user?.name === 'Dr. Sneha Rao' ? 'bg-amber-500 text-white shadow-xs' : 'bg-white/20 hover:bg-white/30 text-white'}`}
            >
              Sneha (NEET)
            </button>
            <button
              onClick={() => handleSimulateLoginSwitch('Counselor', 'Prof. Alok Bansal', 'CAT / MBA')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${user?.name === 'Prof. Alok Bansal' ? 'bg-amber-500 text-white shadow-xs' : 'bg-white/20 hover:bg-white/30 text-white'}`}
            >
              Alok (Counselor)
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: User Profile Settings */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-lg mb-2 flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-indigo-600" />
              <span>Simulated Profile</span>
            </h3>
            <p className="text-xs text-slate-500 mb-6">Update your target exam goals to receive tailored recommendations.</p>

            {profileSuccess && (
              <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl text-xs font-bold mb-6 flex items-center gap-2 border border-emerald-200 animate-fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Profile updated successfully!</span>
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Account Role</label>
                <select
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value as User['role'])}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                >
                  <option value="Student">Student</option>
                  <option value="Aspirant">Aspirant</option>
                  <option value="Counselor">Counselor</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Target Exam Preparation</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. JEE Advanced, NEET, CAT"
                  value={editExamPrep}
                  onChange={(e) => setEditExamPrep(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Target Admission Year</label>
                <input
                  type="number"
                  required
                  min="2025"
                  max="2030"
                  value={editYear}
                  onChange={(e) => setEditYear(parseInt(e.target.value))}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                />
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold rounded-xl text-xs transition shadow-xs flex items-center justify-center gap-1"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{savingProfile ? 'Saving...' : 'Save Profile Settings'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Columns: Saved Colleges & Saved Comparisons */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Section 1: Saved Comparisons */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-lg mb-2 flex items-center gap-2">
              <Scale className="w-5 h-5 text-amber-500" />
              <span>Saved Comparison Tables ({savedComparisons.length})</span>
            </h3>
            <p className="text-xs text-slate-500 mb-6">Quickly reload side-by-side comparison tables you saved during your research.</p>

            {loading ? (
              <div className="h-24 bg-slate-100 rounded-2xl animate-pulse"></div>
            ) : savedComparisons.length === 0 ? (
              <div className="p-8 bg-slate-50 rounded-2xl text-center border border-slate-200">
                <Scale className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <h4 className="font-bold text-slate-700 text-sm mb-1">No comparisons saved yet</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Go to the Compare tab, select 2 or more colleges, and enter a title to save your custom comparison here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {savedComparisons.map(comp => (
                  <div key={comp.id} className="p-5 bg-slate-50 hover:bg-slate-100/80 transition rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-slate-900 text-base mb-1">{comp.title}</h4>
                      <div className="text-xs text-slate-500">Saved on {comp.date} • {comp.collegeIds.length} Colleges compared</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDeleteComparison(comp.id)}
                        className="p-2.5 bg-white hover:bg-rose-50 hover:text-rose-600 text-slate-600 rounded-xl transition shadow-xs border border-slate-200"
                        title="Delete saved comparison"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onLoadComparison(comp.collegeIds)}
                        className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs transition shadow-xs flex items-center gap-1 whitespace-nowrap"
                      >
                        <span>Load Comparison</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section 2: Saved Colleges (Bookmarks) */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-lg mb-2 flex items-center gap-2">
              <BookmarkCheck className="w-5 h-5 text-indigo-600" />
              <span>Bookmarked Colleges ({savedColleges.length})</span>
            </h3>
            <p className="text-xs text-slate-500 mb-6">Your shortlisted colleges for quick reference and decision tracking.</p>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-pulse">
                {[1, 2].map(n => (
                  <div key={n} className="h-48 bg-slate-100 rounded-2xl"></div>
                ))}
              </div>
            ) : savedColleges.length === 0 ? (
              <div className="p-12 bg-slate-50 rounded-2xl text-center border border-slate-200">
                <Building2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <h4 className="font-bold text-slate-700 text-sm mb-1">No bookmarked colleges</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Explore colleges from the main listing and click the bookmark icon on any card to save them to your personal shortlist.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {savedColleges.map(col => (
                  <div key={col.id} className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between">
                    <div className="relative h-36 w-full bg-slate-100 overflow-hidden">
                      <img src={col.image} alt={col.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                      <button
                        onClick={() => onToggleSave(col.id)}
                        className="absolute top-3 right-3 p-2 bg-amber-500 text-white rounded-xl shadow-xs"
                        title="Remove bookmark"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="px-2 py-0.5 bg-indigo-600 text-white text-[10px] font-bold rounded mb-1 inline-block">
                          {col.code}
                        </span>
                        <h4 
                          onClick={() => onSelectCollege(col.id)}
                          className="font-bold text-white text-sm hover:underline cursor-pointer line-clamp-1"
                        >
                          {col.name}
                        </h4>
                        <div className="text-[11px] text-slate-300 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-indigo-400" /> {col.location}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 flex items-center justify-between bg-white border-t border-slate-100">
                      <div className="flex items-center gap-1 bg-amber-500 text-white px-2 py-0.5 rounded text-xs font-bold">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{col.rating}</span>
                      </div>
                      <button
                        onClick={() => onSelectCollege(col.id)}
                        className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow-xs flex items-center gap-1"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
