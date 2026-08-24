import { useState, useEffect } from 'react';
import { Users, Search, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/dashboard/stats`)
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const statCards = [
    { name: 'Total Candidates', value: stats?.total_candidates || 0, icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { name: 'Recent Searches', value: stats?.recent_searches || 0, icon: Search, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { name: 'Avg. Match Score', value: `${stats?.avg_match_score || 0}%`, icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
        <p className="text-slate-400">Here's what's happening with your candidate pool today.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="glass-card p-6 h-32 animate-pulse flex flex-col justify-between">
              <div className="w-1/2 h-4 bg-white/10 rounded"></div>
              <div className="w-1/3 h-8 bg-white/10 rounded"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statCards.map((stat, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={stat.name} 
              className="glass-card p-6 flex items-center justify-between group hover:border-white/20 transition-all cursor-default"
            >
              <div>
                <p className="text-sm font-medium text-slate-400 mb-1">{stat.name}</p>
                <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
              </div>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </motion.div>
          ))}
        </div>
      )}
      
      <div className="glass-card p-8 mt-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-neon-blue to-neon-purple rounded-xl flex items-center justify-center">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">AI Screening Matcher</h2>
            <p className="text-slate-400 text-sm">Find the best candidates for your open roles using semantic search.</p>
          </div>
        </div>
        <p className="text-slate-300 leading-relaxed mb-6 max-w-3xl">
          The Kinetrexa matching engine goes beyond keyword search. It understands the underlying skills and experience required for a role, mapping them against candidate profiles using advanced embeddings and LLM reasoning to explain exactly why someone is a good fit.
        </p>
        <a href="/matcher" className="inline-flex items-center space-x-2 bg-white text-dark-bg font-semibold px-6 py-3 rounded-xl hover:bg-slate-200 transition-colors">
          <span>Start Screening</span>
          <Search className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
