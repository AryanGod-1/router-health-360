import React, { useState } from 'react';
import type { RouterData, RouterStatus } from '../types/router';
import { AlertCircle, AlertTriangle, CheckCircle2, ChevronRight, Search, Thermometer } from 'lucide-react';

interface WorstOffendersTableProps {
  routers: RouterData[];
  selectedRouterId: string | null;
  onSelectRouter: (router: RouterData) => void;
}

export const WorstOffendersTable: React.FC<WorstOffendersTableProps> = ({
  routers,
  selectedRouterId,
  onSelectRouter,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Rank routers by health score ascending (worst offenders first)
  const sortedRouters = [...routers].sort((a, b) => a.healthScore - b.healthScore);

  const filteredRouters = sortedRouters.filter((router) => {
    const matchesStatus =
      filterStatus === 'all' ||
      (filterStatus === 'critical' && router.status === 'critical') ||
      (filterStatus === 'warning' && router.status === 'warning') ||
      (filterStatus === 'healthy' && router.status === 'healthy');

    const matchesSearch =
      router.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      router.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      router.location.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: RouterStatus) => {
    switch (status) {
      case 'critical':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30 shadow-red-glow">
            <AlertCircle className="w-3.5 h-3.5 animate-pulse" />
            Critical
          </span>
        );
      case 'warning':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
            <AlertTriangle className="w-3.5 h-3.5" />
            Warning
          </span>
        );
      case 'healthy':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Healthy
          </span>
        );
    }
  };

  const getHealthScoreColor = (score: number) => {
    if (score < 40) return 'bg-rose-500';
    if (score < 70) return 'bg-amber-400';
    return 'bg-emerald-400';
  };

  return (
    <div className="glass-panel rounded-2xl p-5 md:p-6 border border-slate-800 shadow-glass">
      
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white tracking-tight">Worst-Offenders Ranking</h2>
            <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              Top 10 Routers
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Campus hardware sorted dynamically by real-time health index and failure probability.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search router or room..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
            />
          </div>

          {/* Status Filter Buttons */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
            {['all', 'critical', 'warning', 'healthy'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-2.5 py-1 rounded-md capitalize font-medium transition-all cursor-pointer ${
                  filterStatus === st
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-4">Rank</th>
              <th className="py-3 px-4">Router & Location</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Health Index</th>
              <th className="py-3 px-4">Latency / Loss</th>
              <th className="py-3 px-4">Temp / CPU</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-xs">
            {filteredRouters.map((router, index) => {
              const isSelected = selectedRouterId === router.id;
              const isWorstOffender = index === 0 && router.status === 'critical';

              return (
                <tr
                  key={router.id}
                  onClick={() => onSelectRouter(router)}
                  className={`group transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-800/80 border-l-4 border-cyan-400'
                      : isWorstOffender
                      ? 'bg-rose-950/20 hover:bg-rose-950/30'
                      : 'hover:bg-slate-800/40'
                  }`}
                >
                  {/* Rank */}
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-300">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] ${
                        index === 0
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 font-extrabold'
                          : index < 3
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      #{index + 1}
                    </span>
                  </td>

                  {/* Router & Location */}
                  <td className="py-3.5 px-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                        {router.name}
                        <span className="font-mono text-[10px] text-slate-400 font-normal">({router.id})</span>
                      </span>
                      <span className="text-[11px] text-slate-400">{router.location}</span>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-4">{getStatusBadge(router.status)}</td>

                  {/* Health Score Bar */}
                  <td className="py-3.5 px-4 w-40">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-200 w-7">{router.healthScore}</span>
                      <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${getHealthScoreColor(
                            router.healthScore
                          )}`}
                          style={{ width: `${router.healthScore}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Latency & Loss */}
                  <td className="py-3.5 px-4 font-mono">
                    <div className="flex flex-col">
                      <span className={router.latencyMs > 100 ? 'text-rose-400 font-bold' : 'text-slate-200'}>
                        {router.latencyMs} ms
                      </span>
                      <span className="text-[10px] text-slate-400">{router.packetLossPercent}% loss</span>
                    </div>
                  </td>

                  {/* Temp & CPU */}
                  <td className="py-3.5 px-4 font-mono">
                    <div className="flex flex-col">
                      <span className={`flex items-center gap-1 ${router.temperatureC > 80 ? 'text-rose-400 font-bold' : 'text-slate-300'}`}>
                        <Thermometer className="w-3 h-3 text-slate-500" />
                        {router.temperatureC}°C
                      </span>
                      <span className="text-[10px] text-slate-400">CPU {router.cpuUsagePercent}%</span>
                    </div>
                  </td>

                  {/* Action Button */}
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectRouter(router);
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        isSelected
                          ? 'bg-cyan-500 text-slate-950 shadow-cyan-glow font-bold'
                          : 'bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700'
                      }`}
                    >
                      <span>Inspect Telemetry</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};
