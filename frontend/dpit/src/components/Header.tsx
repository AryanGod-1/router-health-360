import React, { useState, useEffect } from 'react';
import { Radio, Activity, AlertTriangle, ShieldCheck, RefreshCw, Clock } from 'lucide-react';
import type { SystemOverview } from '../types/router';

interface HeaderProps {
  systemOverview: SystemOverview;
  onRefresh: () => void;
}

export const Header: React.FC<HeaderProps> = ({ systemOverview, onRefresh }) => {
  const [time, setTime] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleRefreshClick = () => {
    setIsRefreshing(true);
    onRefresh();
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 md:px-8 py-3.5 shadow-glass backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand & Identity */}
        <div className="flex items-center gap-3.5">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500/20 via-violet-500/20 to-purple-600/30 border border-cyan-400/40 shadow-cyan-glow">
            <Radio className="w-5 h-5 text-cyan-400 animate-pulse" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                Campus Router Health 360
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                Antigravity v3.6
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
              <span>Real-Time Autonomous Telemetry & AI Diagnostic Engine</span>
            </p>
          </div>
        </div>

        {/* Status Indicators & Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Live Clock Pill */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/70 border border-slate-800 text-xs text-slate-300 font-mono">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>{time || '10:24:42 AM'}</span>
          </div>

          {/* Quick Counter Pills */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
            <div className="flex items-center gap-1 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{systemOverview.healthyCount} Healthy</span>
            </div>
            <span className="text-slate-700">|</span>
            <div className="flex items-center gap-1 text-amber-400 font-medium">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{systemOverview.warningCount} Warning</span>
            </div>
            <span className="text-slate-700">|</span>
            <div className="flex items-center gap-1 text-rose-400 font-medium">
              <Activity className="w-3.5 h-3.5" />
              <span>{systemOverview.criticalCount} Critical</span>
            </div>
          </div>

          {/* Refresh Action Button */}
          <button
            onClick={handleRefreshClick}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all text-xs font-semibold active:scale-95 cursor-pointer"
            title="Fetch Fresh Router Telemetry"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-cyan-400' : ''}`} />
            <span className="hidden sm:inline">Refresh Data</span>
          </button>
        </div>

      </div>
    </header>
  );
};
