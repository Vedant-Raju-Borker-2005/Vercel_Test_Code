import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Star, 
  Bookmark, 
  Building2, 
  GraduationCap, 
  Award, 
  Briefcase, 
  TrendingUp, 
  CheckCircle2, 
  PlusCircle, 
  Send
} from 'lucide-react';
import { College, Review, api } from '../services/db';

interface CollegeDetailProps {
  collegeId: string;
  onBack: () => void;
  savedCollegeIds: string[];
  onToggleSave: (id: string) => void;
  compareCollegeIds: string[];
  onToggleCompare: (id: string) => void;
}

export const CollegeDetail: React.FC<CollegeDetailProps> = ({
  collegeId,
  onBack,
  savedCollegeIds,
  onToggleSave,
  compareCollegeIds,
  onToggleCompare
}) => {
  const [college, setCollege] = useState<College | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'placements' | 'reviews'>('overview');

  // New Review Form State
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newYear, setNewYear] = useState('3rd Year Student');
  const [newCourse, setNewCourse] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newPros, setNewPros] = useState('');
  const [newCons, setNewCons] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const colData = await api.getCollegeById(collegeId);
        setCollege(colData);
        if (colData.courses.length > 0) {
          setNewCourse(colData.courses[0].name);
        }
        const revData = await api.getReviews(collegeId);
        setReviews(revData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [collegeId]);

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newSummary || !newPros || !newCons) return;
    setSubmittingReview(true);
    try {
      const added = await api.addReview({
        collegeId,
        author: newAuthor,
        rating: newRating,
        year: newYear,
        courseName: newCourse,
        summary: newSummary,
        pros: newPros,
        cons: newCons
      });
      setReviews([added, ...reviews]);
      setReviewSuccess(true);
      setNewAuthor('');
      setNewSummary('');
      setNewPros('');
      setNewCons('');
      setTimeout(() => setReviewSuccess(false), 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center animate-pulse">
        <div className="h-64 bg-slate-200 rounded-2xl mb-8 max-w-4xl mx-auto"></div>
        <div className="h-8 bg-slate-200 rounded w-1/2 mx-auto mb-4"></div>
        <div className="h-4 bg-slate-200 rounded w-1/3 mx-auto"></div>
      </div>
    );
  }

  if (!college) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">College not found</h2>
        <button onClick={onBack} className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold">
          Go Back
        </button>
      </div>
    );
  }

  const isSaved = savedCollegeIds.includes(college.id);
  const isComparing = compareCollegeIds.includes(college.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Back & Breadcrumb */}
      <button 
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 mb-6 transition group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition" />
        <span>Back to College Listing</span>
      </button>

      {/* College Hero Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-8">
        <div className="relative h-64 sm:h-80 w-full bg-slate-100 overflow-hidden">
          <img src={college.image} alt={college.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>

          {/* Top Actions */}
          <div className="absolute top-4 right-4 flex items-center gap-3">
            <button
              onClick={() => onToggleSave(college.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl backdrop-blur-md text-xs font-bold transition shadow-md ${
                isSaved ? 'bg-amber-500 text-white' : 'bg-white/90 text-slate-800 hover:bg-white'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>{isSaved ? 'Saved' : 'Save College'}</span>
            </button>

            <label 
              className={`flex items-center gap-2 px-4 py-2 rounded-xl backdrop-blur-md text-xs font-bold cursor-pointer transition shadow-md ${
                isComparing ? 'bg-amber-500 text-white' : 'bg-white/90 text-slate-800 hover:bg-white'
              }`}
            >
              <input
                type="checkbox"
                checked={isComparing}
                onChange={() => onToggleCompare(college.id)}
                className="sr-only"
              />
              <span>{isComparing ? 'Comparing' : 'Add Compare'}</span>
            </label>
          </div>

          {/* Bottom Info */}
          <div className="absolute bottom-6 left-6 right-6 text-white max-w-4xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-extrabold rounded-lg shadow-xs">
                {college.code}
              </span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-bold rounded-lg border border-white/20">
                {college.type} University
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2">
              {college.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-indigo-400" />
                <span>{college.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Building2 className="w-4 h-4 text-indigo-400" />
                <span>Est. {college.established}</span>
              </div>
              <div className="flex items-center gap-1">
                <Award className="w-4 h-4 text-amber-400" />
                <span>{college.accreditation}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100 bg-white p-6 border-t border-slate-100">
          <div className="p-2 text-center">
            <div className="text-xs font-bold uppercase text-slate-400 mb-1">Student Rating</div>
            <div className="flex items-center justify-center gap-1 text-2xl font-extrabold text-slate-900">
              <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
              <span>{college.rating}</span>
              <span className="text-xs font-semibold text-slate-500">({reviews.length} reviews)</span>
            </div>
          </div>
          <div className="p-2 text-center">
            <div className="text-xs font-bold uppercase text-slate-400 mb-1">Annual Fees</div>
            <div className="text-2xl font-extrabold text-indigo-600">{college.feesDisplay}</div>
          </div>
          <div className="p-2 text-center">
            <div className="text-xs font-bold uppercase text-slate-400 mb-1">Placement Rate</div>
            <div className="text-2xl font-extrabold text-emerald-600">{college.placementPercent}%</div>
          </div>
          <div className="p-2 text-center">
            <div className="text-xs font-bold uppercase text-slate-400 mb-1">Highest Package</div>
            <div className="text-2xl font-extrabold text-slate-900">{college.highestPackage}</div>
          </div>
        </div>
      </div>

      {/* Detail Navigation Tabs */}
      <div className="flex border-b border-slate-200 mb-8 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('overview')}
          className={`py-4 px-6 font-bold text-sm border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'overview' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Overview & Basic Info</span>
        </button>
        <button
          onClick={() => setActiveTab('courses')}
          className={`py-4 px-6 font-bold text-sm border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'courses' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Courses Offered ({college.courses.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('placements')}
          className={`py-4 px-6 font-bold text-sm border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'placements' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Placements & ROI</span>
        </button>
        <button
          onClick={() => setActiveTab('reviews')}
          className={`py-4 px-6 font-bold text-sm border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'reviews' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Star className="w-4 h-4" />
          <span>Student Reviews ({reviews.length})</span>
        </button>
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-indigo-600" />
                <span>About {college.name}</span>
              </h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {college.basicInfo}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-100">
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <div className="text-xs font-bold text-slate-400 uppercase mb-1">Campus Area</div>
                  <div className="text-base font-extrabold text-slate-800">{college.campusSize}</div>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <div className="text-xs font-bold text-slate-400 uppercase mb-1">Institution Type</div>
                  <div className="text-base font-extrabold text-slate-800">{college.type} Institution</div>
                </div>
              </div>
            </div>

            {/* Quick Highlights */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-600" />
                <span>Key Highlights & Accreditation</span>
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Accreditation & Ranking:</strong> {college.accreditation}</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Top Tier Placements:</strong> Regular recruitment drives by global tech and consulting giants.</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>World Class Faculty:</strong> Highly accomplished professors and research scholars.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            <div className="bg-gradient-to-tr from-indigo-900 to-slate-900 text-white p-6 rounded-3xl shadow-lg">
              <h4 className="font-bold text-base mb-2">Interested in Admission?</h4>
              <p className="text-xs text-slate-300 mb-6 leading-relaxed">
                Check your admission chances instantly using our AI Predictor tool based on your exam rank.
              </p>
              <button 
                onClick={() => {}} // Could trigger predictor tab
                className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl text-xs transition shadow-md flex items-center justify-center gap-2"
              >
                <span>Check College Predictor</span>
              </button>
            </div>

            {/* Top Recruiters Sidebar Box */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
              <h4 className="font-bold text-slate-900 text-sm mb-4 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-indigo-600" />
                <span>Top Recruiters</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {college.topRecruiters.map(rec => (
                  <span key={rec} className="px-3 py-1.5 bg-slate-100 text-slate-800 text-xs font-semibold rounded-xl">
                    {rec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Courses */}
      {activeTab === 'courses' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50">
            <h3 className="font-bold text-slate-900 text-lg">Courses & Fee Structure</h3>
            <p className="text-xs text-slate-500">Comprehensive breakdown of available degrees, eligibility criteria, and cutoff ranks.</p>
          </div>
          <div className="divide-y divide-slate-100">
            {college.courses.map(course => (
              <div key={course.id} className="p-6 hover:bg-slate-50/50 transition grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                <div className="md:col-span-2">
                  <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-lg mb-2 inline-block">
                    {course.category}
                  </span>
                  <h4 className="font-bold text-slate-900 text-base mb-1">{course.name}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-4">
                    <span><strong>Duration:</strong> {course.duration}</span>
                    <span><strong>Eligibility:</strong> {course.eligibility}</span>
                  </p>
                </div>
                <div className="text-left md:text-center">
                  <div className="text-xs font-bold text-slate-400 uppercase mb-0.5">Annual Fees</div>
                  <div className="font-extrabold text-indigo-600 text-base">{course.feesDisplay}</div>
                </div>
                <div className="text-left md:text-right">
                  <div className="text-xs font-bold text-slate-400 uppercase mb-0.5">Expected Cutoff Rank</div>
                  <div className="font-extrabold text-slate-800 text-sm">
                    {course.cutoffRank.JEE && `JEE: ~${course.cutoffRank.JEE}`}
                    {course.cutoffRank.NEET && `NEET: ~${course.cutoffRank.NEET}`}
                    {course.cutoffRank.GATE && `GATE: ~${course.cutoffRank.GATE}`}
                    {course.cutoffRank.CAT && `CAT: ${course.cutoffRank.CAT} %ile`}
                    {!course.cutoffRank.JEE && !course.cutoffRank.NEET && !course.cutoffRank.GATE && !course.cutoffRank.CAT && 'Merit Based'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Placements */}
      {activeTab === 'placements' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs text-center">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner font-extrabold text-xl">
                {college.placementPercent}%
              </div>
              <h4 className="font-bold text-slate-900 text-base mb-1">Placement Percentage</h4>
              <p className="text-xs text-slate-500">Students placed in top multinational companies during campus recruitment.</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs text-center">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner font-extrabold text-xl">
                ₹
              </div>
              <h4 className="font-bold text-slate-900 text-base mb-1">Average Package</h4>
              <div className="text-xl font-extrabold text-indigo-600 mb-1">{college.avgPackage}</div>
              <p className="text-xs text-slate-500">Average annual CTC offered across all major disciplines.</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs text-center">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner font-extrabold text-xl">
                🏆
              </div>
              <h4 className="font-bold text-slate-900 text-base mb-1">Highest Package</h4>
              <div className="text-xl font-extrabold text-amber-600 mb-1">{college.highestPackage}</div>
              <p className="text-xs text-slate-500">Maximum domestic / international package secured by alumni.</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-lg mb-6 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-600" />
              <span>Major Recruiters & Corporate Partners</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {college.topRecruiters.map(rec => (
                <div key={rec} className="p-4 bg-slate-50 rounded-2xl text-center border border-slate-100 flex items-center justify-center min-h-[80px]">
                  <span className="font-bold text-slate-800 text-sm">{rec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Reviews */}
      {activeTab === 'reviews' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Review List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Student Reviews ({reviews.length})</h3>
                <p className="text-xs text-slate-500">Authentic feedback from current students and verified alumni.</p>
              </div>
              <div className="flex items-center gap-1 bg-amber-100 text-amber-800 px-3 py-1.5 rounded-xl font-bold text-sm">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span>{college.rating} / 5.0</span>
              </div>
            </div>

            {reviews.map(rev => (
              <div key={rev.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <div className="font-bold text-slate-900 text-base">{rev.author}</div>
                    <div className="text-xs text-slate-500">{rev.year} • {rev.courseName}</div>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-500 text-white px-2.5 py-1 rounded-lg text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{rev.rating}</span>
                  </div>
                </div>
                <h4 className="font-bold text-slate-800 text-sm">{rev.summary}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-2xl">
                  <div>
                    <div className="font-bold text-emerald-700 mb-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Pros
                    </div>
                    <p className="text-slate-600 leading-relaxed">{rev.pros}</p>
                  </div>
                  <div>
                    <div className="font-bold text-rose-700 mb-1 flex items-center gap-1">
                      <PlusCircle className="w-3.5 h-3.5 rotate-45" /> Cons
                    </div>
                    <p className="text-slate-600 leading-relaxed">{rev.cons}</p>
                  </div>
                </div>
                <div className="text-[10px] text-slate-400 text-right">{rev.date}</div>
              </div>
            ))}
          </div>

          {/* Right Column: Write Review Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs sticky top-24">
              <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-indigo-600" />
                <span>Write a Review</span>
              </h3>
              <p className="text-xs text-slate-500 mb-6">Share your authentic college experience to help future aspirants make the right decision.</p>

              {reviewSuccess && (
                <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl text-xs font-bold mb-6 flex items-center gap-2 border border-emerald-200 animate-fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Review submitted successfully!</span>
                </div>
              )}

              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Course & Year</label>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={newCourse}
                      onChange={(e) => setNewCourse(e.target.value)}
                      className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {college.courses.map(c => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                    <select
                      value={newYear}
                      onChange={(e) => setNewYear(e.target.value)}
                      className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="1st Year Student">1st Year</option>
                      <option value="2nd Year Student">2nd Year</option>
                      <option value="3rd Year Student">3rd Year</option>
                      <option value="Final Year Student">Final Year</option>
                      <option value="Alumnus">Alumnus</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Rating ({newRating} Stars)</label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="0.5"
                    value={newRating}
                    onChange={(e) => setNewRating(parseFloat(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>1 Star</span>
                    <span>3 Stars</span>
                    <span>5 Stars</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Review Headline</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Excellent coding culture but tough grading"
                    value={newSummary}
                    onChange={(e) => setNewSummary(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pros (What you loved)</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Great faculty, amazing placements, beautiful campus..."
                    value={newPros}
                    onChange={(e) => setNewPros(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Cons (Areas of improvement)</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Strict hostel timings, high mess fees..."
                    value={newCons}
                    onChange={(e) => setNewCons(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold rounded-xl text-xs transition shadow-xs flex items-center justify-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submittingReview ? 'Submitting...' : 'Submit Review'}</span>
                </button>
              </form>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
