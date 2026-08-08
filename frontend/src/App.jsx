import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Activity, ShieldAlert, Wifi, Server, Sparkles, RefreshCw, Layers } from 'lucide-react';
import WorstOffendersTable from './components/WorstOffendersTable';
import RouterDetailPanel from './components/RouterDetailPanel';
import CopilotBox from './components/CopilotBox';
import { MOCK_ROUTERS, MOCK_METRICS, MOCK_COMPLAINTS } from './data/mockData';

export default function App() {
  const [routers, setRouters] = useState(MOCK_ROUTERS);
  const [selectedRouterId, setSelectedRouterId] = useState('R-1042');
  const [routerDetail, setRouterDetail] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [isLiveApi, setIsLiveApi] = useState(false);

  const containerRef = useRef(null);
  const metricCardsRef = useRef(null);

  // GSAP Animations: Staggered entrance & Floating cards effect
  useGSAP(() => {
    // 1. Entrance Stagger
    gsap.from('.gsap-fade-in', {
      y: 24,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power3.out'
    });

    // 2. Continuous Antigravity Floating Y-Axis Hover Effect for Summary Cards
    gsap.to('.gsap-float-card', {
      y: -6,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.25
    });
  }, { scope: containerRef });

  // Fetch Rankings / Router List
  useEffect(() => {
    async function fetchRankings() {
      try {
        const res = await fetch('/rankings');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setRouters(data);
            setIsLiveApi(true);
            if (!data.some(r => r.routerId === selectedRouterId)) {
              setSelectedRouterId(data[0].routerId);
            }
          }
        }
      } catch (e) {
        console.log('Using robust mock fallback for router rankings');
      }
    }
    fetchRankings();
  }, []);

  // Fetch Details for Selected Router
  useEffect(() => {
    if (!selectedRouterId) return;

    async function fetchRouterDetail() {
      setLoadingDetail(true);
      try {
        const res = await fetch(`/routers/${selectedRouterId}`);
        if (res.ok) {
          const data = await res.json();
          setRouterDetail(data);
          setLoadingDetail(false);
          return;
        }
      } catch (e) {
        // Fallback mock join
      }

      // Fallback mock detail builder
      const mockMeta = routers.find(r => r.routerId === selectedRouterId) || MOCK_ROUTERS[0];
      const mockMetricsList = MOCK_METRICS[selectedRouterId] || MOCK_METRICS['R-1002'];
      const mockComplaintsList = MOCK_COMPLAINTS[selectedRouterId] || [];

      setRouterDetail({
        ...mockMeta,
        metrics: mockMetricsList,
        complaints: mockComplaintsList
      });
      setLoadingDetail(false);
    }

    fetchRouterDetail();
  }, [selectedRouterId, routers]);

  // Overall Campus Stats
  const totalRouters = routers.length;
  const criticalCount = routers.filter(r => r.healthScore < 50).length;
  const avgHealth = (routers.reduce((acc, r) => acc + r.healthScore, 0) / (totalRouters || 1)).toFixed(1);

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50/30 to-slate-100 p-4 sm:p-6 lg:p-8">
      {/* Top Header Navigation */}
      <header className="glass-header sticky top-0 z-30 mb-8 py-4 px-6 rounded-3xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-sky-600 to-blue-500 text-white shadow-lg shadow-sky-500/30">
            <Wifi className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              Campus Router Health 360
            </h1>
            <p className="text-xs text-slate-500 font-semibold">Real-Time Wireless Network Intelligence & Automated Diagnostics</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-600">
            <span className={`w-2 h-2 rounded-full ${isLiveApi ? 'bg-emerald-500 animate-ping' : 'bg-sky-500'}`} />
            <span>{isLiveApi ? 'Live Backend Connected' : 'Telemetry Active'}</span>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 transition-all"
            title="Refresh Telemetry"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Summary Metric Cards (Antigravity Floating Effect) */}
      <div ref={metricCardsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="gsap-fade-in gsap-float-card glass-card rounded-3xl p-6 shadow-floating border border-white/70">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Monitored Routers</span>
            <Server className="w-5 h-5 text-sky-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 font-mono">{totalRouters}</span>
            <span className="text-xs text-slate-500 font-semibold">Active Nodes</span>
          </div>
        </div>

        <div className="gsap-fade-in gsap-float-card glass-card rounded-3xl p-6 shadow-floating border border-white/70">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Unhealthy Nodes</span>
            <ShieldAlert className="w-5 h-5 text-rose-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-rose-600 font-mono">{criticalCount}</span>
            <span className="text-xs text-rose-500 font-semibold font-mono">Require Attention</span>
          </div>
        </div>

        <div className="gsap-fade-in gsap-float-card glass-card rounded-3xl p-6 shadow-floating border border-white/70">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg Fleet Health</span>
            <Activity className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 font-mono">{avgHealth}%</span>
            <span className="text-xs text-emerald-600 font-semibold">Optimal Baseline</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Worst Offenders Table & Router Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        <div className="gsap-fade-in lg:col-span-6 xl:col-span-5">
          <WorstOffendersTable
            routers={routers}
            selectedRouterId={selectedRouterId}
            onSelectRouter={setSelectedRouterId}
          />
        </div>

        <div className="gsap-fade-in lg:col-span-6 xl:col-span-7">
          <RouterDetailPanel
            detail={routerDetail}
            isLoading={loadingDetail}
          />
        </div>
      </div>

      {/* AI Copilot Section */}
      <div className="gsap-fade-in mb-8">
        <CopilotBox selectedRouterId={selectedRouterId} />
      </div>

      {/* Footer */}
      <footer className="text-center py-6 text-xs text-slate-400 font-medium">
        Campus Router Health 360 · Wireless Infrastructure Operations & Diagnostics
      </footer>
    </div>
  );
}
