import { useState } from 'react';
import { Search, Loader2, User, CheckCircle2, XCircle, ChevronRight, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import RadarChart from '../components/RadarChart';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export default function Matcher() {
  const [jdText, setJdText] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [candidateDetails, setCandidateDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const handleRank = async (e) => {
    e.preventDefault();
    if (!jdText.trim()) return;
    
    setLoading(true);
    setError(null);
    setResults([]);
    setSelectedCandidate(null);
    
    try {
      const res = await fetch(`${API_URL}/api/rank`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jd_text: jdText })
      });
      
      if (!res.ok) throw new Error('Failed to fetch matches. Please try again.');
      
      const data = await res.json();
      setResults(data.results || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const handleSelectCandidate = async (candidate) => {
    setSelectedCandidate(candidate);
    setDetailsLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/candidates/${candidate.candidate_id}`);
      if (!res.ok) throw new Error('Failed to fetch details');
      const data = await res.json();
      setCandidateDetails(data);
    } catch (err) {
      console.error(err);
      setCandidateDetails(null);
    } finally {
      setDetailsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-80px)]">
      {/* Left Column: Input */}
      <div className="lg:col-span-4 flex flex-col h-full space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Screening Matcher</h1>
          <p className="text-slate-400">Paste a Job Description to find the best candidates.</p>
        </div>
        
        <div className="glass-card flex-1 flex flex-col p-6 overflow-hidden">
          <form onSubmit={handleRank} className="flex-1 flex flex-col">
            <div className="flex items-center space-x-2 mb-4">
              <FileText className="w-5 h-5 text-neon-blue" />
              <h2 className="text-lg font-semibold text-white">Job Description</h2>
            </div>
            
            <textarea 
              className="flex-1 w-full p-4 bg-dark-bg border border-dark-border rounded-xl focus:ring-2 focus:ring-neon-blue focus:border-neon-blue outline-none transition-all resize-none text-sm text-slate-300 custom-scrollbar"
              placeholder="Paste the requirements, responsibilities, and skills here..."
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
            />
            
            <button 
              type="submit"
              disabled={loading || !jdText.trim()}
              className="w-full mt-4 bg-gradient-to-r from-neon-blue to-neon-purple hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 px-4 rounded-xl transition-all shadow-lg shadow-neon-blue/20 flex justify-center items-center"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5 mr-2" />
                  <span>Analyzing Candidates...</span>
                </>
              ) : (
                <>
                  <Search className="h-5 w-5 mr-2" />
                  <span>Find Matches</span>
                </>
              )}
            </button>
          </form>
          {error && (
            <div className="mt-4 p-4 bg-red-500/10 text-red-400 rounded-xl text-sm border border-red-500/20">
              {error}
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Results */}
      <div className="lg:col-span-8 flex flex-col h-full">
        <AnimatePresence mode="wait">
          {!selectedCandidate ? (
            <motion.div 
              key="list"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col"
            >
              <div className="flex items-center justify-between mb-6 pt-2">
                <h2 className="text-xl font-bold text-white">Ranked Matches</h2>
                {results.length > 0 && (
                  <span className="bg-neon-blue/10 text-neon-blue text-xs font-semibold px-3 py-1 rounded-full border border-neon-blue/20">
                    {results.length} Candidates Found
                  </span>
                )}
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4 pb-12">
                {results.length === 0 && !loading && (
                  <div className="h-full flex flex-col items-center justify-center text-slate-500 glass-card">
                    <Search className="w-16 h-16 mb-4 opacity-20" />
                    <p>Matches will appear here after analysis.</p>
                  </div>
                )}

                {loading && (
                   <div className="h-full flex flex-col items-center justify-center text-slate-500">
                     <Loader2 className="w-10 h-10 animate-spin text-neon-blue mb-4" />
                     <p className="animate-pulse">Running semantic search across database...</p>
                   </div>
                )}
                
                {!loading && results.map((cand, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    key={cand.candidate_id} 
                    onClick={() => handleSelectCandidate(cand)}
                    className="glass-card p-6 cursor-pointer group hover:border-neon-blue/50 hover:shadow-neon-blue/10 transition-all relative overflow-hidden"
                  >
                    {/* Rank indicator background */}
                    <div className="absolute -right-4 -top-4 text-9xl font-black text-white/5 pointer-events-none transition-transform group-hover:scale-110">
                      {idx + 1}
                    </div>

                    <div className="flex justify-between items-start mb-4 relative z-10">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 flex items-center justify-center text-white font-bold text-lg shadow-inner">
                          {cand.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-bold text-xl text-white group-hover:text-neon-blue transition-colors">{cand.name}</h3>
                          <div className="text-sm font-medium text-slate-400 mt-1">
                            {cand.score >= 80 ? <span className="text-emerald-400">Exceptional Fit</span> : 
                             cand.score >= 60 ? <span className="text-blue-400">Strong Fit</span> : 
                             <span className="text-slate-400">Moderate Fit</span>}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end">
                        <div className="text-3xl font-black neon-text">
                          {cand.score}%
                        </div>
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Match Score</div>
                      </div>
                    </div>
                    
                    <div className="relative z-10 mb-5 text-sm text-slate-300 bg-dark-bg/50 p-4 rounded-xl italic border border-white/5 leading-relaxed">
                      "{cand.verdict}"
                    </div>
                    
                    <div className="relative z-10 grid grid-cols-2 gap-4">
                      {cand.matched_skills && cand.matched_skills.length > 0 && (
                        <div>
                          <div className="flex items-center mb-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-1.5" />
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Matched</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {cand.matched_skills.map(s => (
                              <span key={s} className="px-2 py-1 bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 rounded-md text-[10px] font-semibold">{s}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {cand.missing_skills && cand.missing_skills.length > 0 && (
                        <div>
                          <div className="flex items-center mb-2">
                            <XCircle className="w-4 h-4 text-rose-400 mr-1.5" />
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Missing</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {cand.missing_skills.map(s => (
                              <span key={s} className="px-2 py-1 bg-rose-400/10 text-rose-400 border border-rose-400/20 rounded-md text-[10px] font-semibold">{s}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="details"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="glass-card flex-1 flex flex-col overflow-hidden"
            >
              <div className="bg-dark-bg/50 px-6 py-4 border-b border-dark-border flex items-center justify-between">
                <button 
                  onClick={() => setSelectedCandidate(null)}
                  className="flex items-center text-sm font-medium text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg"
                >
                  <ChevronRight className="w-4 h-4 mr-1 rotate-180" />
                  Back to Results
                </button>
                <div className="font-semibold text-white">Match Analysis</div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                {detailsLoading ? (
                  <div className="flex flex-col items-center justify-center h-full">
                     <Loader2 className="w-10 h-10 animate-spin text-neon-blue mb-4" />
                     <span className="text-slate-400">Loading full profile...</span>
                  </div>
                ) : candidateDetails ? (
                  <div className="space-y-10">
                    
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-dark-border pb-8">
                      <div className="flex items-center space-x-6">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-bold text-3xl shadow-lg shadow-neon-blue/20">
                          {candidateDetails.full_name?.charAt(0) || '?'}
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold text-white mb-1">{candidateDetails.full_name}</h2>
                          <div className="text-neon-blue font-semibold">{candidateDetails.total_experience_years} years experience</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end p-4 bg-dark-bg rounded-xl border border-white/5">
                        <div className="text-4xl font-black neon-text">
                          {selectedCandidate.score}%
                        </div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Overall Match</div>
                      </div>
                    </div>

                    {/* Radar Chart */}
                    <div className="bg-dark-bg rounded-2xl p-6 border border-white/5">
                      <h3 className="text-lg font-semibold text-white mb-4">Skill Gap Analysis</h3>
                      <RadarChart 
                        matchedSkills={selectedCandidate.matched_skills || []} 
                        missingSkills={selectedCandidate.missing_skills || []} 
                      />
                    </div>

                    {/* Work Experience */}
                    <div>
                      <h3 className="text-xl font-bold text-white mb-6">Experience Highlights</h3>
                      <div className="space-y-8">
                        {candidateDetails.work_history?.map((work, i) => (
                          <div key={i} className="relative pl-6 border-l-2 border-dark-border">
                            <div className="absolute w-4 h-4 bg-dark-bg border-2 border-neon-blue rounded-full -left-[9px] top-1"></div>
                            <h4 className="text-white font-bold text-lg">{work.title} <span className="text-slate-500 font-normal">at</span> {work.company}</h4>
                            <p className="text-sm text-neon-blue mb-3 font-medium">{work.duration_years} years</p>
                            <p className="text-slate-300 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5">{work.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                ) : (
                  <div className="text-center py-12 text-red-400">
                    Could not load candidate details. They might not exist in the database.
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
