import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { mockRouters } from './mock/routerData';
import type { RouterData, SystemOverview } from './types/router';
import { Header } from './components/Header';
import { MetricCards } from './components/MetricCards';
import { WorstOffendersTable } from './components/WorstOffendersTable';
import { RouterDetailPanel } from './components/RouterDetailPanel';
import { AICopilotBox } from './components/AICopilotBox';
import { CheckCircle2, Sparkles } from 'lucide-react';

export function App() {
  const [routers, setRouters] = useState<RouterData[]>(mockRouters);
  // Default to worst offender (R-1042) so the 3D rotating red signal canvas is shown right away
  const [selectedRouterId, setSelectedRouterId] = useState<string>('R-1042');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const copilotRef = useRef<HTMLDivElement>(null);

  // Calculate live system overview based on routers state
  const healthyCount = routers.filter((r) => r.status === 'healthy').length;
  const warningCount = routers.filter((r) => r.status === 'warning').length;
  const criticalCount = routers.filter((r) => r.status === 'critical').length;
  const avgHealthScore = Math.round(
    routers.reduce((acc, r) => acc + r.healthScore, 0) / routers.length
  );
  const avgLatencyMs = Math.round(
    routers.reduce((acc, r) => acc + r.latencyMs, 0) / routers.length
  );
  const totalThroughputGbps = Number(
    (routers.reduce((acc, r) => acc + r.throughputMbps, 0) / 1000).toFixed(1)
  );

  const systemOverview: SystemOverview = {
    totalRouters: routers.length,
    healthyCount,
    warningCount,
    criticalCount,
    avgHealthScore,
    avgLatencyMs,
    totalThroughputGbps,
  };

  const selectedRouter = routers.find((r) => r.id === selectedRouterId) || routers[0];

  useEffect(() => {
    // GSAP Staggered Entrance Animation on load
    const ctx = gsap.context(() => {
      gsap.from([metricsRef.current, tableRef.current, detailRef.current, copilotRef.current], {
        opacity: 0,
        y: 35,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleSelectRouter = (router: RouterData) => {
    setSelectedRouterId(router.id);
  };

  const handleRefreshData = () => {
    // Randomize slight telemetry jitter to simulate live data polling
    setRouters((prev) =>
      prev.map((r) => ({
        ...r,
        latencyMs: Math.max(8, r.latencyMs + Math.floor(Math.random() * 5 - 2)),
        throughputMbps: Math.max(30, r.throughputMbps + Math.floor(Math.random() * 20 - 10)),
        lastUpdated: 'Just now',
      }))
    );
    showToast('Refreshed real-time telemetry from 10 campus router nodes');
  };

  const handleExecuteFix = (routerId: string, fixLabel: string) => {
    setRouters((prev) =>
      prev.map((r) => {
        if (r.id === routerId) {
          return {
            ...r,
            healthScore: 94,
            status: 'healthy',
            latencyMs: 14,
            packetLossPercent: 0.1,
            temperatureC: 44.5,
            cpuUsagePercent: 28.0,
            complaints: [],
            copilotInsight: {
              cause: 'Self-Healing Remediation Successfully Applied',
              evidence: ['Dynamic channel reassignment completed', 'Thermal throttling resolved'],
              recommendedFix: 'System is healthy and operating within optimal SLAs.',
              automatedActionAvailable: false,
            },
          };
        }
        return r;
      })
    );
    showToast(`Successfully executed: ${fixLabel} on Router ${routerId}`);
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#060911] text-slate-100 flex flex-col font-sans pb-12">
      
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900/95 border border-cyan-400/50 shadow-cyan-glow text-cyan-200 text-xs font-semibold backdrop-blur-md animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Top Navbar Header */}
      <Header systemOverview={systemOverview} onRefresh={handleRefreshData} />

      {/* Main Dashboard Container */}
      <main className="max-w-7xl w-full mx-auto px-4 md:px-8 mt-4 flex-1">
        
        {/* Floating KPI Metric Cards */}
        <div ref={metricsRef}>
          <MetricCards overview={systemOverview} />
        </div>

        {/* Core Layout Grid: Worst Offenders & Detail / AI Copilot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
          
          {/* Left Main Column: Worst-Offenders Table */}
          <div ref={tableRef} className="lg:col-span-7 flex flex-col gap-6">
            <WorstOffendersTable
              routers={routers}
              selectedRouterId={selectedRouterId}
              onSelectRouter={handleSelectRouter}
            />
          </div>

          {/* Right Column: AI Copilot Assistant */}
          <div ref={copilotRef} className="lg:col-span-5 flex flex-col gap-6">
            <AICopilotBox
              selectedRouter={selectedRouter}
              allRouters={routers}
              onExecuteAutomatedFix={handleExecuteFix}
            />
          </div>

        </div>

        {/* Selected Router Detail Panel (Spans full width below table & copilot for detailed analysis) */}
        <div ref={detailRef} className="my-6">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <h2 className="text-base font-bold text-white tracking-tight">Active Hardware Deep-Dive Inspection</h2>
          </div>

          <RouterDetailPanel
            router={selectedRouter}
            onRunAction={(actionName) => handleExecuteFix(selectedRouter.id, actionName)}
          />
        </div>

      </main>

      {/* Footer */}
      <footer className="max-w-7xl w-full mx-auto px-4 md:px-8 pt-8 mt-auto border-t border-slate-850 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <p>© 2026 Campus Router Health 360 • Antigravity Telemetry Engine</p>
        <p className="font-mono mt-1 sm:mt-0">SLA Standard: 99.95% Network Availability</p>
      </footer>

    </div>
  );
}

export default App;
