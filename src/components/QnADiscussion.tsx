import React, { useState, useEffect } from 'react';
import { 
  MessageSquareQuote, 
  Search, 
  ThumbsUp, 
  MessageCircle, 
  PlusCircle, 
  Send, 
  Tag, 
  User, 
  CheckCircle2, 
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { Question, Answer, api } from '../services/db';

export const QnADiscussion: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTag, setSelectedTag] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Active expanded question for viewing/adding answers
  const [expandedQId, setExpandedQId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [loadingAnswers, setLoadingAnswers] = useState(false);
  const [newAnswerContent, setNewAnswerContent] = useState('');
  const [answerAuthor, setAnswerAuthor] = useState('');
  const [submittingAnswer, setSubmittingAnswer] = useState(false);

  // Ask Question Form State
  const [showAskForm, setShowAskForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState<Question['category']>('Admissions');
  const [newCollegeTag, setNewCollegeTag] = useState('');
  const [newQAuthor, setNewQAuthor] = useState('');
  const [submittingQ, setSubmittingQ] = useState(false);
  const [qSuccess, setQSuccess] = useState(false);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const res = await api.getQuestions(selectedTag);
      // Client side search filter
      if (searchQuery) {
        const filtered = res.filter(q => 
          q.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
          q.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.collegeTag?.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setQuestions(filtered);
      } else {
        setQuestions(res);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [selectedTag, searchQuery]);

  const handleExpandQuestion = async (qId: string) => {
    if (expandedQId === qId) {
      setExpandedQId(null);
      return;
    }
    setExpandedQId(qId);
    setLoadingAnswers(true);
    try {
      const res = await api.getAnswers(qId);
      setAnswers(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAnswers(false);
    }
  };

  const handleUpvote = async (qId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await api.upvoteQuestion(qId);
      setQuestions(questions.map(q => q.id === qId ? { ...q, upvotes: q.upvotes + 1 } : q));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddAnswer = async (e: React.FormEvent, qId: string) => {
    e.preventDefault();
    if (!newAnswerContent || !answerAuthor) return;
    setSubmittingAnswer(true);
    try {
      const newA = await api.addAnswer({
        questionId: qId,
        content: newAnswerContent,
        author: answerAuthor,
        isVerifiedExpert: answerAuthor.toLowerCase().includes('prof') || answerAuthor.toLowerCase().includes('counselor')
      });
      setAnswers([...answers, newA]);
      setNewAnswerContent('');
      setAnswerAuthor('');
      // Update local question answer count
      setQuestions(questions.map(q => q.id === qId ? { ...q, answersCount: q.answersCount + 1 } : q));
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingAnswer(false);
    }
  };

  const handleAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc || !newQAuthor) return;
    setSubmittingQ(true);
    try {
      const newQ = await api.addQuestion({
        title: newTitle,
        description: newDesc,
        category: newCategory,
        collegeTag: newCollegeTag || undefined,
        author: newQAuthor
      });
      setQuestions([newQ, ...questions]);
      setQSuccess(true);
      setNewTitle('');
      setNewDesc('');
      setNewCollegeTag('');
      setNewQAuthor('');
      setTimeout(() => {
        setQSuccess(false);
        setShowAskForm(false);
      }, 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingQ(false);
    }
  };

  const CATEGORIES: Question['category'][] = ['Admissions', 'Placements', 'Cutoffs', 'Campus Life', 'Hostel', 'General'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white mb-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5" /> Peer & Expert Community
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Q&A / Discussion Forum
          </h1>
          <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
            Have doubts about college cutoffs, placement authenticity, or campus culture? Ask our community of verified students, alumni, and expert counselors.
          </p>
        </div>

        <div>
          <button
            onClick={() => setShowAskForm(!showAskForm)}
            className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-sm transition shadow-lg flex items-center gap-2 whitespace-nowrap"
          >
            <PlusCircle className="w-5 h-5" />
            <span>{showAskForm ? 'Close Form' : 'Ask a Question'}</span>
          </button>
        </div>
      </div>

      {/* Ask Question Collapsible Form */}
      {showAskForm && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl mb-8 animate-fade-in">
          <h3 className="font-bold text-slate-900 text-lg mb-2 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-indigo-600" />
            <span>Ask a New Question</span>
          </h3>
          <p className="text-xs text-slate-500 mb-6">Provide clear details so our student community and expert counselors can answer accurately.</p>

          {qSuccess && (
            <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl text-xs font-bold mb-6 flex items-center gap-2 border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Question posted successfully! It is now live on the forum.</span>
            </div>
          )}

          <form onSubmit={handleAskQuestion} className="space-y-4 max-w-3xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Name / Alias</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aman (JEE Aspirant)"
                  value={newQAuthor}
                  onChange={(e) => setNewQAuthor(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as Question['category'])}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {CATEGORIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Question Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Is BITS Pilani worth the ₹25 Lakh total fees?"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Related College Tag (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. BITS Pilani"
                  value={newCollegeTag}
                  onChange={(e) => setNewCollegeTag(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Detailed Description</label>
              <textarea
                required
                rows={3}
                placeholder="Explain your academic background, doubts, or specific comparison criteria..."
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={submittingQ}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold rounded-xl text-xs transition shadow-xs flex items-center gap-1"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submittingQ ? 'Posting...' : 'Post Question'}</span>
            </button>
          </form>
        </div>
      )}

      {/* Filter Bar & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mb-8">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          <button
            onClick={() => setSelectedTag('')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              selectedTag === '' ? 'bg-indigo-600 text-white shadow-xs shadow-indigo-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Questions
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedTag(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                selectedTag === cat ? 'bg-indigo-600 text-white shadow-xs shadow-indigo-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search discussions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Questions List */}
      {loading ? (
        <div className="space-y-4 py-12 animate-pulse">
          {[1, 2, 3].map(n => (
            <div key={n} className="h-32 bg-white rounded-3xl border border-slate-200 p-6"></div>
          ))}
        </div>
      ) : questions.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs">
          <MessageSquareQuote className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-800 mb-1">No questions found</h3>
          <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
            We couldn't find any questions matching your selected tag or search query. Be the first to ask a question!
          </p>
          <button
            onClick={() => { setSelectedTag(''); setSearchQuery(''); }}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {questions.map(q => {
            const isExpanded = expandedQId === q.id;
            return (
              <div key={q.id} className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden transition hover:shadow-md">
                
                {/* Question Header & Body */}
                <div 
                  onClick={() => handleExpandQuestion(q.id)}
                  className="p-6 sm:p-8 cursor-pointer flex flex-col sm:flex-row sm:items-start justify-between gap-6"
                >
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-bold rounded-lg border border-indigo-100">
                        {q.category}
                      </span>
                      {q.collegeTag && (
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-700 font-semibold rounded-lg flex items-center gap-1">
                          <Tag className="w-3 h-3 text-slate-400" /> {q.collegeTag}
                        </span>
                      )}
                      <span className="text-slate-400 flex items-center gap-1 ml-auto sm:ml-0">
                        <User className="w-3 h-3" /> {q.author} • {q.date}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">
                      {q.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {q.description}
                    </p>
                  </div>

                  {/* Upvote & Answers Count Badges */}
                  <div className="flex sm:flex-col items-center sm:items-end gap-3 shrink-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    <button
                      onClick={(e) => handleUpvote(q.id, e)}
                      className="flex items-center gap-1.5 px-4 py-2 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 rounded-xl text-xs font-bold transition border border-slate-200 shadow-xs"
                    >
                      <ThumbsUp className="w-4 h-4 text-indigo-600" />
                      <span>{q.upvotes} Upvotes</span>
                    </button>

                    <div className="flex items-center gap-1.5 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-xs font-bold border border-indigo-100">
                      <MessageCircle className="w-4 h-4" />
                      <span>{q.answersCount} Answers</span>
                    </div>
                  </div>
                </div>

                {/* Expanded Answers Section */}
                {isExpanded && (
                  <div className="bg-slate-50 border-t border-slate-200 p-6 sm:p-8 space-y-6 animate-fade-in">
                    <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-indigo-600" />
                      <span>Answers & Discussion ({answers.length})</span>
                    </h4>

                    {loadingAnswers ? (
                      <div className="py-8 text-center text-xs text-slate-500 animate-pulse">Loading answers...</div>
                    ) : answers.length === 0 ? (
                      <div className="py-8 text-center bg-white rounded-2xl border border-slate-200 p-6">
                        <p className="text-slate-500 text-xs mb-1 font-medium">No answers submitted yet.</p>
                        <p className="text-slate-400 text-[11px]">Be the first to help out your fellow aspirant!</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {answers.map(ans => (
                          <div key={ans.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-slate-900 text-sm">{ans.author}</span>
                                {ans.isVerifiedExpert && (
                                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-extrabold rounded-full flex items-center gap-1 border border-emerald-200 shadow-xs">
                                    <Sparkles className="w-3 h-3 text-emerald-600" /> Verified Expert
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-slate-400">{ans.date}</span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{ans.content}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Submit Answer Form */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs mt-6">
                      <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5">
                        <PlusCircle className="w-4 h-4 text-indigo-600" />
                        <span>Submit Your Answer</span>
                      </h5>
                      <form onSubmit={(e) => handleAddAnswer(e, q.id)} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">Your Name / Credentials</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Siddharth (IITB Alumnus) or Prof. Sharma"
                              value={answerAuthor}
                              onChange={(e) => setAnswerAuthor(e.target.value)}
                              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">Your Answer / Advice</label>
                          <textarea
                            required
                            rows={3}
                            placeholder="Provide clear, factual guidance or personal experience..."
                            value={newAnswerContent}
                            onChange={(e) => setNewAnswerContent(e.target.value)}
                            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                          ></textarea>
                        </div>

                        <button
                          type="submit"
                          disabled={submittingAnswer}
                          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold rounded-xl text-xs transition shadow-xs flex items-center gap-1"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>{submittingAnswer ? 'Submitting...' : 'Post Answer'}</span>
                        </button>
                      </form>
                    </div>

                  </div>
                )}

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
