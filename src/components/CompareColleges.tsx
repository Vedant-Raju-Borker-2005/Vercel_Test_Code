import React, { useState, useEffect } from 'react';
import { 
  Scale, 
  Trash2, 
  Plus, 
  Trophy, 
  Star, 
  MapPin, 
  DollarSign, 
  TrendingUp, 
  Building2, 
  Briefcase, 
  Save, 
  CheckCircle2 
} from 'lucide-react';
import { College, api } from '../services/db';

interface CompareCollegesProps {
  compareCollegeIds: string[];
  onRemoveCompare: (id: string) => void;
  onAddCompare: (id: string) => void;
  onClearCompare: () => void;
  onSelectCollege: (id: string) => void;
}

export const CompareColleges: React.FC<CompareCollegesProps> = ({
  compareCollegeIds,
  onRemoveCompare,
  onAddCompare,
  onClearCompare,
  onSelectCollege
}) => {
  const [colleges, setColleges] = useState<College[]>([]);
  const [allColleges, setAllColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Save Comparison State
  const [comparisonTitle, setComparisonTitle] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Add College Modal / Select State
  const [selectedToAdd, setSelectedToAdd] = useState('');

  useEffect(() => {
    const fetchCompareData = async () => {
      setLoading(true);
      try {
        const compareList = await api.getCollegesByIds(compareCollegeIds);
        setColleges(compareList);
        const allList = await api.getAllCollegesRaw();
        setAllColleges(allList);

        // Set default title
        if (compareList.length >= 2) {
          setComparisonTitle(compareList.map(c => c.code).join(' vs '));
        } else {
          setComparisonTitle('');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompareData();
  }, [compareCollegeIds]);

  const handleSaveComparison = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comparisonTitle || colleges.length < 2) return;
    setSaving(true);
    try {
      await api.saveComparison(comparisonTitle, compareCollegeIds);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleAddSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    if (id) {
      onAddCompare(id);
      setSelectedToAdd('');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center animate-pulse">
        <div className="h-12 bg-slate-200 rounded-xl max-w-md mx-auto mb-12"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(n => (
            <div key={n} className="h-96 bg-slate-200 rounded-3xl"></div>
          ))}
        </div>
      </div>
    );
  }

  // Find Winners for Decision Making
  let bestRating = -1;
  let lowestFees = Infinity;
  let bestPlacement = -1;

  colleges.forEach(c => {
    if (c.rating > bestRating) bestRating = c.rating;
    if (c.fees < lowestFees) lowestFees = c.fees;
    if (c.placementPercent > bestPlacement) bestPlacement = c.placementPercent;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 text-white mb-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-3">
            <Scale className="w-3.5 h-3.5" /> High Priority Decision Tool
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Side-by-Side College Comparison
          </h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Evaluate fees, placement rates, student ratings, and top recruiters side-by-side. Our automated decision engine highlights the best metric in each row.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {colleges.length >= 2 && (
            <form onSubmit={handleSaveComparison} className="flex items-center gap-2 bg-white/10 p-2 rounded-2xl backdrop-blur-md border border-white/20">
              <input 
                type="text" 
                placeholder="Name this comparison..." 
                value={comparisonTitle}
                onChange={(e) => setComparisonTitle(e.target.value)}
                className="bg-white text-slate-900 px-3 py-2 rounded-xl text-xs font-semibold focus:outline-none w-48"
              />
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold rounded-xl text-xs transition shadow-xs flex items-center gap-1.5 whitespace-nowrap"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? 'Saving...' : 'Save Comparison'}</span>
              </button>
            </form>
          )}

          {colleges.length > 0 && (
            <button 
              onClick={onClearCompare}
              className="px-4 py-3 bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 rounded-2xl text-xs font-bold transition flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {saveSuccess && (
        <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl text-sm font-bold mb-8 flex items-center gap-2 border border-emerald-200 animate-fade-in shadow-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>Comparison saved successfully! You can access it anytime from the "Saved & Profile" tab.</span>
        </div>
      )}

      {/* Empty State / Add Colleges Prompt */}
      {colleges.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Scale className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No colleges selected for comparison</h3>
          <p className="text-slate-500 text-sm mb-8">
            You can select colleges from the Explore tab by clicking "Add Compare" on any college card, or choose one directly from the dropdown below to start comparing instantly!
          </p>

          <div className="max-w-md mx-auto">
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2 text-left">Select College to Compare</label>
            <select
              value={selectedToAdd}
              onChange={handleAddSelect}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
            >
              <option value="">-- Choose a College --</option>
              {allColleges.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
              ))}
            </select>
          </div>
        </div>
      ) : (
        /* Comparison Table Container */
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          
          {/* Table Header Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-slate-50 border-b border-slate-200">
            
            {/* Column 1: Labels */}
            <div className="p-6 hidden md:flex flex-col justify-end bg-slate-100/50">
              <div className="text-sm font-bold text-slate-700">Comparison Metrics</div>
              <div className="text-xs text-slate-400 mt-0.5">Highlighted cells indicate the superior metric</div>
            </div>

            {/* Columns 2-4: Selected Colleges */}
            {colleges.map(col => (
              <div key={col.id} className="p-6 flex flex-col justify-between bg-white relative group">
                <div>
                  <div className="relative h-32 w-full rounded-2xl overflow-hidden mb-4 bg-slate-100">
                    <img src={col.image} alt={col.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-indigo-600 text-white text-[10px] font-bold rounded">
                      {col.code}
                    </span>
                  </div>
                  <h3 
                    onClick={() => onSelectCollege(col.id)}
                    className="font-bold text-slate-900 text-base hover:text-indigo-600 transition cursor-pointer line-clamp-2 mb-1"
                  >
                    {col.name}
                  </h3>
                  <div className="text-xs text-slate-500 mb-4">{col.location}</div>
                </div>

                {/* Remove from compare button */}
                <button
                  onClick={() => onRemoveCompare(col.id)}
                  className="w-full py-2 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-600 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            ))}

            {/* Empty Slot if < 3 colleges */}
            {colleges.length < 3 && (
              <div className="p-6 flex flex-col items-center justify-center bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-3xl m-4 text-center min-h-[250px]">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-3">
                  <Plus className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-800 text-sm mb-1">Add Another College</h4>
                <p className="text-xs text-slate-500 max-w-xs mb-4">Select a college to compare side-by-side with your existing selections.</p>
                <select
                  value={selectedToAdd}
                  onChange={handleAddSelect}
                  className="w-full max-w-xs p-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold shadow-xs"
                >
                  <option value="">-- Choose College --</option>
                  {allColleges.filter(c => !compareCollegeIds.includes(c.id)).map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
                  ))}
                </select>
              </div>
            )}

          </div>

          {/* Metric Rows */}
          <div className="divide-y divide-slate-200">
            
            {/* Row 1: Student Rating */}
            <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 items-center">
              <div className="p-4 md:p-6 bg-slate-50 font-bold text-xs uppercase tracking-wider text-slate-600 flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500" />
                <span>Student Rating (out of 5)</span>
              </div>
              {colleges.map(col => {
                const isWinner = col.rating === bestRating;
                return (
                  <div key={col.id} className={`p-4 md:p-6 flex items-center justify-between ${isWinner ? 'bg-emerald-50/60' : 'bg-white'}`}>
                    <div className="flex items-center gap-1.5 text-base font-extrabold text-slate-900">
                      <span>{col.rating}</span>
                      <span className="text-xs font-semibold text-slate-400">({col.reviewCount})</span>
                    </div>
                    {isWinner && (
                      <span className="flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-bold border border-emerald-200 shadow-xs">
                        <Trophy className="w-3.5 h-3.5 text-emerald-600" /> Winner
                      </span>
                    )}
                  </div>
                );
              })}
              {colleges.length < 3 && <div className="bg-slate-50/30 hidden md:block"></div>}
            </div>

            {/* Row 2: Annual Fees */}
            <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 items-center">
              <div className="p-4 md:p-6 bg-slate-50 font-bold text-xs uppercase tracking-wider text-slate-600 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-indigo-600" />
                <span>Annual Tuition Fees</span>
              </div>
              {colleges.map(col => {
                const isWinner = col.fees === lowestFees;
                return (
                  <div key={col.id} className={`p-4 md:p-6 flex items-center justify-between ${isWinner ? 'bg-emerald-50/60' : 'bg-white'}`}>
                    <div className="text-base font-extrabold text-indigo-600">{col.feesDisplay}</div>
                    {isWinner && (
                      <span className="flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-bold border border-emerald-200 shadow-xs">
                        <Trophy className="w-3.5 h-3.5 text-emerald-600" /> Lowest Fees
                      </span>
                    )}
                  </div>
                );
              })}
              {colleges.length < 3 && <div className="bg-slate-50/30 hidden md:block"></div>}
            </div>

            {/* Row 3: Placement Rate */}
            <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 items-center">
              <div className="p-4 md:p-6 bg-slate-50 font-bold text-xs uppercase tracking-wider text-slate-600 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <span>Placement Percentage</span>
              </div>
              {colleges.map(col => {
                const isWinner = col.placementPercent === bestPlacement;
                return (
                  <div key={col.id} className={`p-4 md:p-6 flex items-center justify-between ${isWinner ? 'bg-emerald-50/60' : 'bg-white'}`}>
                    <div className="text-base font-extrabold text-emerald-600">{col.placementPercent}%</div>
                    {isWinner && (
                      <span className="flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-bold border border-emerald-200 shadow-xs">
                        <Trophy className="w-3.5 h-3.5 text-emerald-600" /> Highest %
                      </span>
                    )}
                  </div>
                );
              })}
              {colleges.length < 3 && <div className="bg-slate-50/30 hidden md:block"></div>}
            </div>

            {/* Row 4: Highest & Avg Package */}
            <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 items-center">
              <div className="p-4 md:p-6 bg-slate-50 font-bold text-xs uppercase tracking-wider text-slate-600 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-slate-500" />
                <span>Salary Packages (Highest / Avg)</span>
              </div>
              {colleges.map(col => (
                <div key={col.id} className="p-4 md:p-6 bg-white space-y-1">
                  <div className="text-xs text-slate-500">Highest: <strong className="text-slate-900 font-extrabold text-sm">{col.highestPackage}</strong></div>
                  <div className="text-xs text-slate-500">Average: <strong className="text-indigo-600 font-extrabold text-sm">{col.avgPackage}</strong></div>
                </div>
              ))}
              {colleges.length < 3 && <div className="bg-slate-50/30 hidden md:block"></div>}
            </div>

            {/* Row 5: Location & Campus Size */}
            <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 items-center">
              <div className="p-4 md:p-6 bg-slate-50 font-bold text-xs uppercase tracking-wider text-slate-600 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-500" />
                <span>Location & Campus Area</span>
              </div>
              {colleges.map(col => (
                <div key={col.id} className="p-4 md:p-6 bg-white space-y-1">
                  <div className="text-xs font-bold text-slate-800">{col.location}</div>
                  <div className="text-xs text-slate-500">Campus: {col.campusSize}</div>
                </div>
              ))}
              {colleges.length < 3 && <div className="bg-slate-50/30 hidden md:block"></div>}
            </div>

            {/* Row 6: Top Recruiters */}
            <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 items-center">
              <div className="p-4 md:p-6 bg-slate-50 font-bold text-xs uppercase tracking-wider text-slate-600 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-slate-500" />
                <span>Top Corporate Recruiters</span>
              </div>
              {colleges.map(col => (
                <div key={col.id} className="p-4 md:p-6 bg-white">
                  <div className="flex flex-wrap gap-1.5">
                    {col.topRecruiters.slice(0, 5).map(rec => (
                      <span key={rec} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-[10px] font-semibold rounded-lg">
                        {rec}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              {colleges.length < 3 && <div className="bg-slate-50/30 hidden md:block"></div>}
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
