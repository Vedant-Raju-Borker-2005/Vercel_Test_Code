import React, { useState } from 'react';
import { 
  Calculator, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  ArrowRight, 
  Building2, 
  Sparkles
} from 'lucide-react';
import { College, Course, api } from '../services/db';

interface PredictorToolProps {
  onSelectCollege: (id: string) => void;
}

interface PredictedResult {
  college: College;
  matchedCourse: Course;
  chance: 'Good Chance' | 'Tough Competition' | 'Reach / Hard';
  cutoff: number;
}

export const PredictorTool: React.FC<PredictorToolProps> = ({ onSelectCollege }) => {
  const [exam, setExam] = useState<'JEE' | 'NEET' | 'GATE' | 'CAT'>('JEE');
  const [rank, setRank] = useState<number | ''>(2500);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<PredictedResult[]>([]);
  const [hasPredicted, setHasPredicted] = useState(false);

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rank === '' || rank <= 0) return;
    setLoading(true);
    try {
      const res = await api.predictColleges(exam, rank);
      setResults(res);
      setHasPredicted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getChanceBadge = (chance: PredictedResult['chance']) => {
    switch (chance) {
      case 'Good Chance':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-extrabold border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Good Chance
          </span>
        );
      case 'Tough Competition':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-800 rounded-lg text-xs font-extrabold border border-amber-200">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Tough Competition
          </span>
        );
      case 'Reach / Hard':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-rose-100 text-rose-800 rounded-lg text-xs font-extrabold border border-rose-200">
            <HelpCircle className="w-3.5 h-3.5 text-rose-600" /> Reach / Hard
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white mb-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold mb-3">
            <Calculator className="w-3.5 h-3.5" /> AI-Powered Cutoff Engine
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            College Predictor Tool
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mb-8 leading-relaxed">
            Enter your competitive exam rank or percentile to instantly discover your admission chances across top engineering, medical, and management institutions in India.
          </p>

          {/* Form Box */}
          <form onSubmit={handlePredict} className="bg-white p-6 rounded-2xl shadow-2xl text-slate-900 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end border border-slate-100">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Select Exam
              </label>
              <select
                value={exam}
                onChange={(e) => {
                  const newExam = e.target.value as 'JEE' | 'NEET' | 'GATE' | 'CAT';
                  setExam(newExam);
                  setRank(newExam === 'CAT' ? 95 : 2500);
                }}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
              >
                <option value="JEE">JEE Main / Advanced</option>
                <option value="NEET">NEET UG (Medical)</option>
                <option value="GATE">GATE (M.Tech)</option>
                <option value="CAT">CAT (MBA Percentile)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                {exam === 'CAT' ? 'Expected Percentile' : 'Expected Rank'}
              </label>
              <input
                type="number"
                required
                min="1"
                max={exam === 'CAT' ? 100 : 1000000}
                step={exam === 'CAT' ? '0.1' : '1'}
                placeholder={exam === 'CAT' ? 'e.g. 98.5' : 'e.g. 5000'}
                value={rank}
                onChange={(e) => setRank(e.target.value === '' ? '' : parseFloat(e.target.value))}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold rounded-xl text-sm transition shadow-md flex items-center justify-center gap-2 h-[46px]"
            >
              <Search className="w-4 h-4" />
              <span>{loading ? 'Analyzing...' : 'Predict Colleges'}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Results Section */}
      {loading ? (
        <div className="py-16 text-center space-y-4 animate-pulse">
          <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-6 h-6 animate-spin" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">Matching your rank against historical cutoff datasets...</h3>
          <p className="text-slate-400 text-sm">Please wait while our engine categorizes your admission probabilities.</p>
        </div>
      ) : hasPredicted ? (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">
                Prediction Results for {exam} {exam === 'CAT' ? `${rank} Percentile` : `Rank ${rank}`}
              </h3>
              <p className="text-xs text-slate-500">Based on previous year closing ranks and seat matrix availability.</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <span className="flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Good Chance
              </span>
              <span className="flex items-center gap-1 text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span> Tough
              </span>
              <span className="flex items-center gap-1 text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200">
                <span className="w-2 h-2 rounded-full bg-rose-500"></span> Reach
              </span>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs">
              <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-800 mb-1">No direct course matches found</h3>
              <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
                Your inputted rank may be outside the closing cutoff ranges for the current database sample. Try adjusting your rank or selecting a different exam.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((item, index) => (
                <div key={`${item.college.id}-${item.matchedCourse.id}-${index}`} className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition flex flex-col justify-between overflow-hidden group">
                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-800 text-[10px] font-extrabold rounded-lg">
                        {item.college.code}
                      </span>
                      {getChanceBadge(item.chance)}
                    </div>

                    <div>
                      <h4 
                        onClick={() => onSelectCollege(item.college.id)}
                        className="font-bold text-slate-900 text-base hover:text-indigo-600 transition cursor-pointer line-clamp-1 mb-1"
                      >
                        {item.college.name}
                      </h4>
                      <div className="text-xs text-slate-500 mb-3">{item.college.location}</div>
                      
                      {/* Course Box */}
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5 mb-4">
                        <div className="text-xs font-bold text-indigo-900 line-clamp-1">{item.matchedCourse.name}</div>
                        <div className="flex justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/60">
                          <span>{exam} Cutoff: <strong>{exam === 'CAT' ? `${item.cutoff} %ile` : `~${item.cutoff}`}</strong></span>
                          <span>Duration: <strong>{item.matchedCourse.duration}</strong></span>
                        </div>
                      </div>

                      {/* Fees & Package */}
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <div className="text-slate-400 font-medium">Annual Fees</div>
                          <div className="font-extrabold text-slate-800">{item.matchedCourse.feesDisplay}</div>
                        </div>
                        <div>
                          <div className="text-slate-400 font-medium">Highest Package</div>
                          <div className="font-extrabold text-emerald-600">{item.college.highestPackage}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-semibold">
                      Est. {item.college.established} • {item.college.type}
                    </span>
                    <button
                      onClick={() => onSelectCollege(item.college.id)}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-xs"
                    >
                      <span>View College</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      ) : null}

    </div>
  );
};
