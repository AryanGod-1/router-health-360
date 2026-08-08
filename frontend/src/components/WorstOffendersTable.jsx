import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Search, Filter, Cpu, Building, MessageSquare } from 'lucide-react';

export default function WorstOffendersTable({ routers, selectedRouterId, onSelectRouter }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [buildingFilter, setBuildingFilter] = useState('ALL');

  const buildings = ['ALL', ...Array.from(new Set(routers.map(r => r.building).filter(Boolean)))];

  const filteredRouters = routers.filter(router => {
    const matchesSearch = 
      router.routerId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      router.building.toLowerCase().includes(searchTerm.toLowerCase()) ||
      router.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (router.topIssue && router.topIssue.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesBuilding = buildingFilter === 'ALL' || router.building === buildingFilter;
    return matchesSearch && matchesBuilding;
  });

  return (
    <div className="glass-card rounded-3xl p-6 shadow-floating border border-white/60 relative overflow-hidden">
      {/* Table Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-amber-500/10 text-amber-600 border border-amber-500/20">
              <AlertTriangle className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Worst-Performing Routers</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-medium">Ranked by lowest health score from 24-hour network telemetry</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search router, issue..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 text-xs font-medium rounded-xl bg-slate-100/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/50 transition-all w-44 sm:w-56"
            />
          </div>

          <div className="relative">
            <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={buildingFilter}
              onChange={(e) => setBuildingFilter(e.target.value)}
              className="pl-8 pr-6 py-2 text-xs font-medium rounded-xl bg-slate-100/80 border border-slate-200/80 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/50 appearance-none transition-all cursor-pointer"
            >
              {buildings.map(b => (
                <option key={b} value={b}>{b === 'ALL' ? 'All Buildings' : b}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/60 bg-white/60 backdrop-blur-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100/70 border-b border-slate-200/70 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-3.5 px-4">Rank & Router ID</th>
              <th className="py-3.5 px-4">Model & Firmware</th>
              <th className="py-3.5 px-4">Location</th>
              <th className="py-3.5 px-4 text-center">Health Score</th>
              <th className="py-3.5 px-4">Primary Issue</th>
              <th className="py-3.5 px-4 text-center">Complaints</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs font-medium">
            {filteredRouters.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-8 text-center text-slate-400">
                  No router records match your search query.
                </td>
              </tr>
            ) : (
              filteredRouters.map((router, index) => {
                const isSelected = router.routerId === selectedRouterId;
                const isCritical = router.healthScore < 50;
                const isWarning = router.healthScore >= 50 && router.healthScore < 70;

                return (
                  <tr
                    key={router.routerId}
                    onClick={() => onSelectRouter(router.routerId)}
                    className={`cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? 'bg-sky-500/10 border-l-4 border-l-sky-500 shadow-sm'
                        : 'hover:bg-slate-50/80'
                    }`}
                  >
                    {/* Rank & ID */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-lg text-[10px] font-black flex items-center justify-center ${
                          index === 0 ? 'bg-red-500 text-white' :
                          index === 1 ? 'bg-amber-500 text-white' :
                          index === 2 ? 'bg-orange-500 text-white' : 'bg-slate-200 text-slate-700'
                        }`}>
                          #{index + 1}
                        </span>
                        <span className="font-bold text-slate-900 font-mono text-sm">{router.routerId}</span>
                      </div>
                    </td>

                    {/* Model */}
                    <td className="py-3.5 px-4 text-slate-700">
                      <div className="flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-slate-400" />
                        <span>{router.model}</span>
                        <span className="text-[10px] text-slate-400 px-1.5 py-0.5 rounded bg-slate-100 font-mono">
                          {router.firmwareVersion}
                        </span>
                      </div>
                    </td>

                    {/* Location */}
                    <td className="py-3.5 px-4 text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5 text-slate-400" />
                        <span>{router.building}</span>
                        <span className="text-slate-400">Rm {router.room}</span>
                      </div>
                    </td>

                    {/* Health Score */}
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-black font-mono shadow-sm ${
                        isCritical
                          ? 'bg-red-100 text-red-700 border border-red-200'
                          : isWarning
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}>
                        {router.healthScore} / 100
                      </span>
                    </td>

                    {/* Primary Issue */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        {isCritical || isWarning ? (
                          <AlertTriangle className={`w-3.5 h-3.5 flex-shrink-0 ${isCritical ? 'text-red-500' : 'text-amber-500'}`} />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        )}
                        <span className={`truncate max-w-[180px] ${isCritical ? 'text-red-600 font-semibold' : 'text-slate-700'}`}>
                          {router.topIssue || 'Optimal'}
                        </span>
                      </div>
                    </td>

                    {/* Complaints */}
                    <td className="py-3.5 px-4 text-center">
                      {router.complaintCount > 0 ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-50 text-rose-600 border border-rose-200 font-bold text-[11px]">
                          <MessageSquare className="w-3 h-3" />
                          {router.complaintCount}
                        </span>
                      ) : (
                        <span className="text-slate-300 font-mono text-[11px]">—</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
