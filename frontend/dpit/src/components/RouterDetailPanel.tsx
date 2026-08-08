import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import type { RouterData } from '../types/router';
import { Router3DCanvas } from './3D/Router3DCanvas';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Activity,
  MessageSquare,
  Network,
  RefreshCcw,
  Wifi,
  Zap,
} from 'lucide-react';

interface RouterDetailPanelProps {
  router: RouterData | null;
  onClose?: () => void;
  onRunAction: (actionName: string) => void;
}

export const RouterDetailPanel: React.FC<RouterDetailPanelProps> = ({
  router,
  onRunAction,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (router && panelRef.current) {
      // GSAP smooth slide & fade-in transition when router detail is opened or changed
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 20, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power2.out' }
      );
    }
  }, [router?.id]);

  if (!router) {
    return (
      <div className="glass-panel rounded-2xl p-8 border border-slate-800 text-center flex flex-col items-center justify-center min-h-[400px]">
        <Network className="w-12 h-12 text-slate-600 mb-3 animate-pulse" />
        <h3 className="text-base font-bold text-slate-300">No Router Selected</h3>
        <p className="text-xs text-slate-400 max-w-sm mt-1">
          Select any router from the Worst-Offenders table to inspect real-time 3D telemetry, dual bandwidth charts, and linked student/faculty complaints.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={panelRef}
      className={`glass-panel rounded-2xl p-5 md:p-6 border shadow-glass transition-all ${
        router.status === 'critical'
          ? 'border-rose-500/40 glass-panel-danger'
          : router.status === 'warning'
          ? 'border-amber-500/30'
          : 'border-slate-800'
      }`}
    >
      {/* Top Header & Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-extrabold text-white tracking-tight">{router.name}</h2>
            <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-slate-900 text-cyan-400 border border-slate-700">
              {router.id}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                router.status === 'critical'
                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                  : router.status === 'warning'
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              }`}
            >
              {router.status} Status
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 mt-2 font-mono">
            <span>Location: <strong className="text-slate-200">{router.location}</strong></span>
            <span>IP: <strong className="text-slate-200">{router.ip}</strong></span>
            <span>Model: <strong className="text-slate-200">{router.model}</strong></span>
            <span>Uptime: <strong className="text-slate-200">{router.uptime}</strong></span>
          </div>
        </div>

        {/* Quick Remediation Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {router.status === 'critical' && (
            <button
              onClick={() => onRunAction('Thermal Cool-Down & Client Offload')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500 text-white font-bold text-xs shadow-red-glow hover:bg-rose-600 transition-all cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Trigger Thermal Cool-Down</span>
            </button>
          )}

          <button
            onClick={() => onRunAction('Reboot Router Gateway')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all cursor-pointer"
          >
            <RefreshCcw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Reboot Gateway</span>
          </button>
        </div>
      </div>

      {/* Grid Layout: 3D Canvas & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 my-5">
        
        {/* Left 3D Telemetry Canvas Column */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <Router3DCanvas status={router.status} healthScore={router.healthScore} />

          {/* Quick Metrics Badges */}
          <div className="grid grid-cols-3 gap-2 mt-3">
            <div className="glass-panel p-2.5 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Latency</span>
              <p className={`text-sm font-extrabold font-mono ${router.latencyMs > 100 ? 'text-rose-400' : 'text-slate-100'}`}>
                {router.latencyMs} ms
              </p>
            </div>
            <div className="glass-panel p-2.5 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Packet Loss</span>
              <p className={`text-sm font-extrabold font-mono ${router.packetLossPercent > 10 ? 'text-rose-400' : 'text-slate-100'}`}>
                {router.packetLossPercent}%
              </p>
            </div>
            <div className="glass-panel p-2.5 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Temp / CPU</span>
              <p className={`text-sm font-extrabold font-mono ${router.temperatureC > 80 ? 'text-rose-400' : 'text-slate-100'}`}>
                {router.temperatureC}°C / {router.cpuUsagePercent}%
              </p>
            </div>
          </div>
        </div>

        {/* Right Charts Column: Dual Data Visualization */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          
          {/* Chart 1: Speed & Throughput Over Time */}
          <div className="glass-panel p-4 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Wifi className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs font-bold text-slate-200">Throughput & Bandwidth (Mbps)</h4>
              </div>
              <span className="text-[11px] font-mono text-cyan-400">Current: {router.throughputMbps} Mbps</span>
            </div>
            
            <div className="h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={router.metricsHistory}>
                  <defs>
                    <linearGradient id="throughputGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#00f3ff" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="throughput"
                    stroke="#00f3ff"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#throughputGlow)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Latency (ms) & Packet Loss (%) Over Time */}
          <div className="glass-panel p-4 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-violet-400" />
                <h4 className="text-xs font-bold text-slate-200">Latency (ms) & Packet Loss (%)</h4>
              </div>
              <span className="text-[11px] font-mono text-rose-400">Loss: {router.packetLossPercent}%</span>
            </div>

            <div className="h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={router.metricsHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
                  <YAxis yAxisId="left" stroke="#8b5cf6" tick={{ fontSize: 10 }} />
                  <YAxis yAxisId="right" orientation="right" stroke="#ff3366" tick={{ fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                  />
                  <Line yAxisId="left" type="monotone" dataKey="latency" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 3 }} />
                  <Line yAxisId="right" type="monotone" dataKey="packetLoss" stroke="#ff3366" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>

      {/* Linked User Complaints Section (Scrollable Area) */}
      <div className="mt-5 pt-4 border-t border-slate-800">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white">Linked Campus User Complaints</h3>
            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-xs text-slate-300 font-mono">
              {router.complaints.length} Reports
            </span>
          </div>

          <span className="text-[11px] text-slate-400">Linked to SSID Telemetry</span>
        </div>

        {router.complaints.length === 0 ? (
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-center text-xs text-slate-400">
            No active user complaints submitted for this router. Signal quality is nominal.
          </div>
        ) : (
          <div className="max-h-48 overflow-y-auto space-y-2.5 pr-1">
            {router.complaints.map((complaint) => (
              <div
                key={complaint.id}
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col md:flex-row md:items-center justify-between gap-2"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-200">{complaint.user}</span>
                    <span className="text-[10px] text-slate-400 font-mono">({complaint.role})</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {complaint.affectedArea}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 italic">"{complaint.text}"</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-[10px] text-slate-500 font-mono">{complaint.timestamp}</span>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase ${
                      complaint.severity === 'critical'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : complaint.severity === 'warning'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    }`}
                  >
                    {complaint.severity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
