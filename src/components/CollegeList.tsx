import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  DollarSign, 
  Star, 
  Bookmark, 
  Check, 
  SlidersHorizontal, 
  ArrowRight, 
  Building2, 
  Briefcase,
  Layers,
  Sparkles
} from 'lucide-react';
import { College, api } from '../services/db';

interface CollegeListProps {
  onSelectCollege: (id: string) => void;
  savedCollegeIds: string[];
  onToggleSave: (id: string) => void;
  compareCollegeIds: string[];
  onToggleCompare: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onGoToCompare: () => void;
}

export const CollegeList: React.FC<CollegeListProps> = ({
  onSelectCollege,
  savedCollegeIds,
  onToggleSave,
  compareCollegeIds,
  onToggleCompare,
  searchQuery,
  setSearchQuery,
  onGoToCompare
}) => {
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  // Filter States
  const [locationFilter, setLocationFilter] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [maxFeesFilter, setMaxFeesFilter] = useState<number>(0);
  const [page, setPage] = useState(1);
  const limit = 6;

  const fetchColleges = async () => {
    setLoading(true);
    try {
      const res = await api.getColleges({
        search: searchQuery,
        location: locationFilter,
        courseCategory: courseFilter,
        maxFees: maxFeesFilter,
        page,
        limit
      });
      setColleges(res.data);
      setTotalCount(res.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, [searchQuery, locationFilter, courseFilter, maxFeesFilter, page]);

  // Reset page to 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [searchQuery, locationFilter, courseFilter, maxFeesFilter]);

  const totalPages = Math.ceil(totalCount / limit) || 1;

  const LOCATIONS = ['Maharashtra', 'Rajasthan', 'Delhi NCR', 'Tamil Nadu', 'Gujarat', 'Karnataka'];
  const COURSES = ['Engineering', 'Medical', 'Management'];
  const FEES_OPTIONS = [
    { label: 'Any Fees', value: 0 },
    { label: 'Under ₹1 Lakh / yr', value: 100000 },
    { label: 'Under ₹3 Lakhs / yr', value: 300000 },
    { label: 'Under ₹6 Lakhs / yr', value: 600000 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-10 text-white mb-8 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-60 h-60 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -left-10 -bottom-10 w-60 h-60 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" /> India's Premier College Directory
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Find Your Dream College. <br className="hidden sm:block"/>Make the Right Decision.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mb-6 leading-relaxed">
            Explore top-ranked institutions, compare fees, placement statistics, cutoff ranks, and read authentic student reviews to secure your future.
          </p>

          {/* Search Bar in Hero for Mobile & Desktop */}
          <div className="flex flex-col sm:flex-row gap-3 bg-white/10 p-2 rounded-xl backdrop-blur-md border border-white/20 shadow-lg">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search colleges by name, city, exam (e.g. IIT, BITS, Vellore)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-white text-slate-900 placeholder-slate-400 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Column: Filters */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
                <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
                <span>Filter Colleges</span>
              </div>
              {(locationFilter || courseFilter || maxFeesFilter > 0 || searchQuery) && (
                <button
                  onClick={() => {
                    setLocationFilter('');
                    setCourseFilter('');
                    setMaxFeesFilter(0);
                    setSearchQuery('');
                  }}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition"
                >
                  Reset All
                </button>
              )}
            </div>

            {/* Filter 1: State / Location */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" /> State / Region
              </label>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
              >
                <option value="">All Locations (India)</option>
                {LOCATIONS.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Filter 2: Course Category */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-slate-400" /> Stream / Course
              </label>
              <div className="space-y-2">
                <button
                  onClick={() => setCourseFilter('')}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition flex items-center justify-between ${
                    courseFilter === '' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-transparent'
                  }`}
                >
                  <span>All Streams</span>
                  {courseFilter === '' && <Check className="w-4 h-4" />}
                </button>
                {COURSES.map(c => (
                  <button
                    key={c}
                    onClick={() => setCourseFilter(c)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition flex items-center justify-between ${
                      courseFilter === c ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-transparent'
                    }`}
                  >
                    <span>{c}</span>
                    {courseFilter === c && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter 3: Maximum Fees */}
            <div className="mb-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-slate-400" /> Max Annual Fees
              </label>
              <div className="space-y-2">
                {FEES_OPTIONS.map(opt => (
                  <label 
                    key={opt.value} 
                    className={`flex items-center gap-3 p-2.5 rounded-xl border text-sm font-medium cursor-pointer transition ${
                      maxFeesFilter === opt.value ? 'bg-indigo-50 border-indigo-300 text-indigo-900 shadow-xs' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="radio"
                      name="feesFilter"
                      value={opt.value}
                      checked={maxFeesFilter === opt.value}
                      onChange={() => setMaxFeesFilter(opt.value)}
                      className="text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Quick Stats Box */}
            <div className="mt-6 pt-6 border-t border-slate-100 bg-slate-50 p-4 rounded-xl">
              <div className="text-xs font-bold text-slate-500 uppercase mb-1">Results Found</div>
              <div className="text-2xl font-extrabold text-indigo-600">{totalCount} Colleges</div>
              <div className="text-xs text-slate-500 mt-1">Based on active search and filter criteria</div>
            </div>

          </div>
        </div>

        {/* Right Column: College Cards & Pagination */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Top Bar above Cards */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="text-sm text-slate-600">
              Showing <span className="font-bold text-slate-900">{Math.min(totalCount, (page - 1) * limit + 1)}</span> to <span className="font-bold text-slate-900">{Math.min(totalCount, page * limit)}</span> of <span className="font-bold text-slate-900">{totalCount}</span> colleges
            </div>

            {/* Compare Quick Access Tray */}
            {compareCollegeIds.length > 0 && (
              <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 p-2 rounded-xl">
                <span className="text-xs font-bold text-amber-900">
                  {compareCollegeIds.length} Selected for Compare
                </span>
                <button
                  onClick={onGoToCompare}
                  className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 shadow-xs"
                >
                  <span>Compare Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-12">
              {[1, 2, 3, 4].map(n => (
                <div key={n} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs animate-pulse">
                  <div className="h-48 bg-slate-200 rounded-xl mb-4"></div>
                  <div className="h-6 bg-slate-200 rounded w-3/4 mb-3"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2 mb-6"></div>
                  <div className="h-10 bg-slate-200 rounded-xl"></div>
                </div>
              ))}
            </div>
          ) : colleges.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-xs">
              <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-800 mb-1">No colleges found</h3>
              <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
                We couldn't find any colleges matching your exact search or filter criteria. Try broadening your filters or clearing your search query.
              </p>
              <button
                onClick={() => {
                  setLocationFilter('');
                  setCourseFilter('');
                  setMaxFeesFilter(0);
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition shadow-xs"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            /* College Cards Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {colleges.map((col) => {
                const isSaved = savedCollegeIds.includes(col.id);
                const isComparing = compareCollegeIds.includes(col.id);

                return (
                  <div 
                    key={col.id} 
                    className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col overflow-hidden group"
                  >
                    {/* Card Header Image */}
                    <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                      <img 
                        src={col.image} 
                        alt={col.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span className="px-2.5 py-1 bg-white/95 backdrop-blur-xs text-slate-900 text-xs font-extrabold rounded-lg shadow-xs">
                          {col.code}
                        </span>
                        <span className="px-2.5 py-1 bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-xs">
                          {col.type}
                        </span>
                      </div>

                      {/* Bookmark Button */}
                      <button
                        onClick={() => onToggleSave(col.id)}
                        className={`absolute top-3 right-3 p-2 rounded-xl backdrop-blur-xs transition shadow-xs ${
                          isSaved ? 'bg-amber-500 text-white' : 'bg-white/80 text-slate-700 hover:bg-white'
                        }`}
                        title={isSaved ? 'Remove Bookmark' : 'Save College'}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>

                      {/* Bottom Image Info */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                        <div>
                          <div className="flex items-center gap-1 text-xs text-slate-200 mb-0.5">
                            <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                            <span>{col.location}</span>
                          </div>
                        </div>
                        {/* Rating Badge */}
                        <div className="flex items-center gap-1 bg-amber-500 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-xs">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>{col.rating}</span>
                          <span className="text-[10px] text-amber-100">({col.reviewCount})</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h3 
                          onClick={() => onSelectCollege(col.id)}
                          className="font-bold text-slate-900 text-base hover:text-indigo-600 transition cursor-pointer line-clamp-2 mb-2"
                        >
                          {col.name}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2 mb-4">
                          {col.basicInfo}
                        </p>

                        {/* Specs Grid */}
                        <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl mb-4 text-xs">
                          <div>
                            <div className="text-slate-400 font-medium">Annual Fees</div>
                            <div className="font-extrabold text-slate-800 text-sm">{col.feesDisplay}</div>
                          </div>
                          <div>
                            <div className="text-slate-400 font-medium">Highest Package</div>
                            <div className="font-extrabold text-emerald-600 text-sm">{col.highestPackage}</div>
                          </div>
                        </div>

                        {/* Top Recruiters */}
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                          <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">
                            <strong className="text-slate-800">Recruiters:</strong> {col.topRecruiters.slice(0, 3).join(', ')}...
                          </span>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        {/* Compare Checkbox */}
                        <label 
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition flex-1 justify-center ${
                            isComparing ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isComparing}
                            onChange={() => onToggleCompare(col.id)}
                            className="text-amber-600 focus:ring-amber-500 rounded border-slate-300"
                          />
                          <span>{isComparing ? 'Comparing' : 'Add Compare'}</span>
                        </label>

                        {/* View Details Button */}
                        <button
                          onClick={() => onSelectCollege(col.id)}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow-xs flex items-center gap-1 flex-1 justify-center"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination Controls */}
          {!loading && colleges.length > 0 && (
            <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mt-8">
              <button
                onClick={() => setPage(p => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed text-slate-700 rounded-xl text-sm font-semibold transition"
              >
                Previous
              </button>
              <div className="text-sm font-medium text-slate-600">
                Page <span className="font-bold text-slate-900">{page}</span> of <span className="font-bold text-slate-900">{totalPages}</span>
              </div>
              <button
                onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                disabled={page === totalPages}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed text-slate-700 rounded-xl text-sm font-semibold transition"
              >
                Next
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
