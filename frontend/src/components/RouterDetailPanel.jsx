import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line, BarChart, Bar } from 'recharts';
import { Cpu, MapPin, User, Calendar, MessageSquare, Activity, Wifi, ShieldAlert, Sparkles } from 'lucide-react';
import Router3DModel from './Router3DModel';

export default function RouterDetailPanel({ detail, isLoading }) {
  if (isLoading) {
    return (
      <div className="glass-card rounded-3xl p-8 h-96 flex flex-col items-center justify-center text-slate-400 gap-3">
        <div className="w-10 h-10 border-4 border-sky-500/30 border-t-sky-500 rounded-full animate-spin" />
        <span className="text-sm font-medium">Fetching real-time router telemetry...</span>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="glass-card rounded-3xl p-8 text-center text-slate-400">
        Select a router from the worst-offenders table to inspect details.
      </div>
    );
  }

  const { routerId, model, firmwareVersion, building, room, userType, issueDate, metrics = [], complaints = [] } = detail;

  // Calculate quick stats
  const avgSpeed = metrics.length ? (metrics.reduce((acc, m) => acc + m.avgSpeedMbps, 0) / metrics.length).toFixed(1) : 0;
  const avgLatency = metrics.length ? (metrics.reduce((acc, m) => acc + m.latencyMs, 0) / metrics.length).toFixed(0) : 0;
  const totalDisconnects = metrics.reduce((acc, m) => acc + m.disconnects, 0);
  const avgLoss = metrics.length ? (metrics.reduce((acc, m) => acc + m.packetLossPct, 0) / metrics.length).toFixed(1) : 0;

  // Calculate health score & status
  const isUnhealthy = avgLoss > 2.0 || totalDisconnects >= 3 || avgLatency > 60 || avgSpeed < 30;
  const healthScore = Math.max(10, Math.min(99, Math.round(100 - (avgLoss * 12 + totalDisconnects * 8 + (avgLatency > 50 ? avgLatency - 50 : 0)))));

  // Format hours for charts
  const chartData = metrics.map(m => {
    const timeStr = m.hour ? m.hour.split('T')[1] || m.hour : '';
    return {
      time: timeStr,
      speed: m.avgSpeedMbps,
      latency: m.latencyMs,
      loss: m.packetLossPct,
      disconnects: m.disconnects
    };
  });

  return (
    <div className="glass-card rounded-3xl p-6 shadow-floating border border-white/60 relative overflow-hidden transition-all duration-300">
      {/* Top Header Information */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200/60">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-extrabold text-slate-900 font-mono tracking-tight">{routerId}</h2>
            <span className={`px-3 py-1 rounded-full text-xs font-bold font-mono shadow-sm ${
              isUnhealthy ? 'bg-red-100 text-red-700 border border-red-200' : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
            }`}>
              {isUnhealthy ? 'FAULTY TELEMETRY' : 'OPTIMAL STATUS'}
            </span>
          </div>

          {/* Metadata Chips */}
          <div className="flex flex-wrap items-center gap-3 mt-3 text-xs font-medium text-slate-600">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100/80 border border-slate-200/60">
              <Cpu className="w-3.5 h-3.5 text-slate-400" />
              <span>{model}</span>
              <span className="text-[10px] text-slate-400 font-mono">({firmwareVersion})</span>
            </div>

            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100/80 border border-slate-200/60">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{building}, Room {room}</span>
            </div>

            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100/80 border border-slate-200/60">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span className="capitalize">{userType} router</span>
            </div>

            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100/80 border border-slate-200/60">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>Installed: {issueDate}</span>
            </div>
          </div>
        </div>

        {/* 3D Model Render Container */}
        <div className="w-full lg:w-72 flex-shrink-0">
          <Router3DModel healthScore={healthScore} isUnhealthy={isUnhealthy} />
        </div>
      </div>

      {/* Quick Summary Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6">
        <div className="p-4 rounded-2xl bg-white/70 border border-slate-200/70 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Avg Speed</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-xl font-black text-slate-900 font-mono">{avgSpeed}</span>
            <span className="text-xs text-slate-500 font-medium">Mbps</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/70 border border-slate-200/70 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Avg Latency</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className={`text-xl font-black font-mono ${Number(avgLatency) > 60 ? 'text-red-600' : 'text-slate-900'}`}>{avgLatency}</span>
            <span className="text-xs text-slate-500 font-medium">ms</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/70 border border-slate-200/70 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Avg Packet Loss</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className={`text-xl font-black font-mono ${Number(avgLoss) > 2.0 ? 'text-red-600' : 'text-slate-900'}`}>{avgLoss}</span>
            <span className="text-xs text-slate-500 font-medium">%</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/70 border border-slate-200/70 shadow-sm">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Total Disconnects</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className={`text-xl font-black font-mono ${totalDisconnects > 2 ? 'text-red-600' : 'text-slate-900'}`}>{totalDisconnects}</span>
            <span className="text-xs text-slate-500 font-medium">drops</span>
          </div>
        </div>
      </div>

      {/* Two Responsive Data Visualization Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-6">
        {/* Chart 1: Speed over 24 hours */}
        <div className="p-5 rounded-2xl bg-white/80 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Wifi className="w-4 h-4 text-sky-500" />
              <h3 className="text-sm font-bold text-slate-900">Average Bandwidth Speed (24 Hours)</h3>
            </div>
            <span className="text-[11px] font-mono text-slate-400">Mbps</span>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="speedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="speed" stroke="#0284c7" strokeWidth={2.5} fillOpacity={1} fill="url(#speedGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Latency & Disconnect Drops over 24 hours */}
        <div className="p-5 rounded-2xl bg-white/80 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-rose-500" />
              <h3 className="text-sm font-bold text-slate-900">Latency & Disconnect Drops (24 Hours)</h3>
            </div>
            <span className="text-[11px] font-mono text-slate-400">ms / drops</span>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                />
                <Line type="monotone" dataKey="latency" name="Latency (ms)" stroke="#f43f5e" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="loss" name="Packet Loss (%)" stroke="#eab308" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Linked User Complaints Section */}
      <div className="mt-6 pt-6 border-t border-slate-200/60">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-rose-500" />
            <h3 className="text-sm font-bold text-slate-900">Linked Student / Staff Complaints</h3>
          </div>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-mono">
            {complaints.length} active tickets
          </span>
        </div>

        {complaints.length === 0 ? (
          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/60 text-xs font-medium text-emerald-800 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>No user complaints filed for router {routerId} in the last 14 days.</span>
          </div>
        ) : (
          <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
            {complaints.map((c, i) => (
              <div key={c.ticketId || i} className="p-3.5 rounded-2xl bg-white/90 border border-slate-200/70 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="flex items-start gap-2.5">
                  <span className="px-2 py-1 rounded-lg bg-rose-100 text-rose-700 font-mono font-bold text-[10px] flex-shrink-0">
                    {c.ticketId}
                  </span>
                  <p className="text-slate-800 font-medium leading-relaxed">{c.complaintText}</p>
                </div>
                <span className="text-[10px] font-mono text-slate-400 flex-shrink-0 self-end sm:self-center">
                  {c.date}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
