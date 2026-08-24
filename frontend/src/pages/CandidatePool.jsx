import { useState, useEffect } from 'react';
import { Search, User, Briefcase, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export default function CandidatePool() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/candidates`)
      .then(res => res.json())
      .then(data => {
        setCandidates(data.candidates || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filteredCandidates = candidates.filter(c => 
    c.full_name?.toLowerCase().includes(search.toLowerCase()) ||
    c.skills?.some(s => s.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Candidate Pool</h1>
          <p className="text-slate-400">Browse and manage all parsed candidate profiles.</p>
        </div>
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search name or skills..." 
            className="pl-10 pr-4 py-2 bg-dark-card border border-dark-border rounded-xl focus:ring-2 focus:ring-neon-blue focus:border-neon-blue outline-none text-white w-64 transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left List */}
        <div className="lg:col-span-5 space-y-4 h-[calc(100vh-200px)] overflow-y-auto pr-2 custom-scrollbar">
          {loading ? (
            <div className="text-center py-12 text-slate-500">Loading candidates...</div>
          ) : filteredCandidates.length === 0 ? (
            <div className="text-center py-12 text-slate-500 glass-card">No candidates found.</div>
          ) : (
            filteredCandidates.map((cand, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                key={cand.candidate_id}
                onClick={() => setSelectedCandidate(cand)}
                className={`glass-card p-5 cursor-pointer transition-all border ${selectedCandidate?.candidate_id === cand.candidate_id ? 'border-neon-blue bg-neon-blue/5' : 'hover:border-white/20'}`}
              >
                <div className="flex items-center space-x-4 mb-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold border border-slate-700">
                    {cand.full_name?.charAt(0) || '?'}
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{cand.full_name}</h3>
                    <p className="text-xs text-slate-400">{cand.total_experience_years} years experience</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {cand.skills?.slice(0, 4).map((skill, i) => (
                    <span key={i} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-md text-[10px] font-medium text-slate-300">
                      {skill}
                    </span>
                  ))}
                  {cand.skills?.length > 4 && (
                    <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-md text-[10px] font-medium text-slate-400">
                      +{cand.skills.length - 4}
                    </span>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Right Details */}
        <div className="lg:col-span-7">
          {selectedCandidate ? (
            <div className="glass-card p-8 h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center space-x-6 border-b border-dark-border pb-8 mb-8">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-bold text-3xl shadow-lg shadow-neon-blue/20">
                  {selectedCandidate.full_name?.charAt(0) || '?'}
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">{selectedCandidate.full_name}</h2>
                  <div className="flex items-center space-x-4 text-sm text-slate-400">
                    <span className="flex items-center"><Briefcase className="w-4 h-4 mr-1"/> {selectedCandidate.total_experience_years} YOE</span>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <Briefcase className="w-5 h-5 mr-2 text-neon-blue" />
                    Work Experience
                  </h3>
                  <div className="space-y-6">
                    {selectedCandidate.work_history?.map((work, i) => (
                      <div key={i} className="relative pl-6 border-l-2 border-dark-border">
                        <div className="absolute w-3 h-3 bg-dark-bg border-2 border-neon-blue rounded-full -left-[7.5px] top-1.5"></div>
                        <h4 className="text-white font-medium text-lg">{work.title} <span className="text-slate-500 font-normal">at</span> {work.company}</h4>
                        <p className="text-xs text-neon-blue mb-2 tracking-widest uppercase font-semibold">{work.duration_years} years</p>
                        <p className="text-sm text-slate-400 leading-relaxed">{work.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <Sparkles className="w-5 h-5 mr-2 text-neon-purple" />
                    Technical Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCandidate.skills?.map((skill, i) => (
                      <span key={i} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <GraduationCap className="w-5 h-5 mr-2 text-emerald-400" />
                    Education
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedCandidate.education?.map((edu, i) => (
                      <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-xl">
                        <div className="font-semibold text-white">{edu.degree}</div>
                        <div className="text-sm text-slate-400">{edu.field}</div>
                        <div className="text-sm text-slate-500 mt-2">{edu.institution} • {edu.year}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card h-[calc(100vh-200px)] flex flex-col items-center justify-center text-slate-500">
              <User className="w-16 h-16 mb-4 opacity-20" />
              <p>Select a candidate from the list to view their full profile.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
