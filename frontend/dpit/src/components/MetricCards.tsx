import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import type { SystemOverview } from '../types/router';
import { ShieldAlert, Zap, Activity, Wifi, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface MetricCardsProps {
  overview: SystemOverview;
}

export const MetricCards: React.FC<MetricCardsProps> = ({ overview }) => {
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const card4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP Continuous subtle Y-axis floating animation for weightless Antigravity effect
    const cards = [card1Ref.current, card2Ref.current, card3Ref.current, card4Ref.current];

    cards.forEach((card, index) => {
      if (!card) return;
      
      gsap.to(card, {
        y: index % 2 === 0 ? -6 : -4,
        duration: 2.4 + index * 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.2,
      });
    });

    return () => {
      cards.forEach((card) => {
        if (card) gsap.killTweensOf(card);
      });
    };
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 my-6">
      
      {/* Metric 1: Overall Health Score */}
      <div
        ref={card1Ref}
        className="glass-panel-interactive p-5 rounded-2xl relative overflow-hidden group border border-slate-800 hover:border-cyan-500/40"
      >
        <div className="absolute top-0 right-0 w-28 h-28 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all" />
        
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Overall Health Score</span>
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Zap className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold tracking-tight text-white">{overview.avgHealthScore}</span>
          <span className="text-sm font-medium text-slate-400">/ 100</span>
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs text-amber-400 font-medium">
          <ArrowDownRight className="w-3.5 h-3.5" />
          <span>-4.2% from 24h baseline</span>
        </div>
      </div>

      {/* Metric 2: Critical Outages */}
      <div
        ref={card2Ref}
        className="glass-panel-interactive p-5 rounded-2xl relative overflow-hidden group border border-slate-800 hover:border-rose-500/40 glass-panel-danger"
      >
        <div className="absolute top-0 right-0 w-28 h-28 bg-rose-500/15 rounded-full blur-2xl group-hover:bg-rose-500/25 transition-all" />
        
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-rose-300/80 uppercase tracking-wider">Critical Faults</span>
          <div className="w-9 h-9 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 animate-pulse">
            <ShieldAlert className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold tracking-tight text-rose-400">{overview.criticalCount}</span>
          <span className="text-xs font-medium text-rose-300/70">Routers Failing</span>
        </div>

        <div className="mt-3 flex items-center gap-1 text-xs text-rose-400 font-medium">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping inline-block mr-1" />
          <span>Requires Immediate Admin Intervention</span>
        </div>
      </div>

      {/* Metric 3: Avg Latency */}
      <div
        ref={card3Ref}
        className="glass-panel-interactive p-5 rounded-2xl relative overflow-hidden group border border-slate-800 hover:border-violet-500/40"
      >
        <div className="absolute top-0 right-0 w-28 h-28 bg-violet-500/10 rounded-full blur-2xl group-hover:bg-violet-500/20 transition-all" />
        
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Latency</span>
          <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
            <Activity className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold tracking-tight text-white">{overview.avgLatencyMs}</span>
          <span className="text-xs font-medium text-slate-400">ms</span>
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
          <ArrowUpRight className="w-3.5 h-3.5" />
          <span>8 Core Switches Nominal</span>
        </div>
      </div>

      {/* Metric 4: Campus Throughput */}
      <div
        ref={card4Ref}
        className="glass-panel-interactive p-5 rounded-2xl relative overflow-hidden group border border-slate-800 hover:border-cyan-500/40"
      >
        <div className="absolute top-0 right-0 w-28 h-28 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all" />
        
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Bandwidth</span>
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Wifi className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold tracking-tight text-white">{overview.totalThroughputGbps}</span>
          <span className="text-xs font-medium text-slate-400">Gbps Active</span>
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs text-cyan-400 font-medium">
          <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block mr-1" />
          <span>Peak Academic Rush Period</span>
        </div>
      </div>

    </div>
  );
};
