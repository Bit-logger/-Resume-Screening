import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Sidebar() {
  const links = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Screening Matcher', path: '/matcher', icon: Sparkles },
    { name: 'Candidate Pool', path: '/candidates', icon: Users },
  ];

  return (
    <aside className="w-64 flex flex-col bg-dark-bg border-r border-dark-border h-screen sticky top-0">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-br from-neon-blue to-neon-purple rounded-xl flex items-center justify-center shadow-lg shadow-neon-blue/20">
          <Sparkles className="text-white w-5 h-5" />
        </div>
        <h1 className="text-xl font-bold neon-text tracking-tight">Kinetrexa</h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium",
                  isActive 
                    ? "bg-dark-card border border-white/10 text-white shadow-lg shadow-black/50" 
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={cn("w-5 h-5", isActive ? "text-neon-blue" : "text-slate-500 group-hover:text-slate-300")} />
                  <span>{link.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-dark-border">
        <div className="flex items-center space-x-3 px-4 py-3 bg-dark-card rounded-xl border border-white/5">
          <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-sm">
            R
          </div>
          <div className="text-sm">
            <p className="text-white font-medium">Recruiter</p>
            <p className="text-slate-500 text-xs">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
