import React, { useState } from 'react';
import type { RouterData } from '../types/router';
import { Bot, Sparkles, Send, AlertTriangle, Terminal, ArrowRight, ShieldCheck } from 'lucide-react';

interface AICopilotBoxProps {
  selectedRouter: RouterData | null;
  allRouters: RouterData[];
  onExecuteAutomatedFix: (routerId: string, fixLabel: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text?: string;
  insight?: {
    routerId: string;
    routerName: string;
    cause: string;
    evidence: string[];
    recommendedFix: string;
    automatedActionAvailable: boolean;
    fixActionLabel?: string;
  };
  timestamp: string;
}

export const AICopilotBox: React.FC<AICopilotBoxProps> = ({
  selectedRouter,
  allRouters,
  onExecuteAutomatedFix,
}) => {
  const [queryInput, setQueryInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'ai',
      text: 'Hello Admin! I am your Antigravity Autonomous AI Copilot. Ask me about any router degradation, latency anomaly, or thermal overflow.',
      timestamp: '10:24 AM',
    },
    {
      id: 'msg-sample',
      sender: 'ai',
      insight: selectedRouter?.copilotInsight
        ? {
            routerId: selectedRouter.id,
            routerName: selectedRouter.name,
            cause: selectedRouter.copilotInsight.cause,
            evidence: selectedRouter.copilotInsight.evidence,
            recommendedFix: selectedRouter.copilotInsight.recommendedFix,
            automatedActionAvailable: selectedRouter.copilotInsight.automatedActionAvailable,
            fixActionLabel: selectedRouter.copilotInsight.fixActionLabel,
          }
        : {
            routerId: 'R-1042',
            routerName: 'Science Complex 3F Core',
            cause: 'Thermal Throttling & Buffer Queue Overflow',
            evidence: [
              'Internal temperature reached critical threshold (84.2°C > 75°C max threshold)',
              'CPU execution queue saturated at 98.4% utilization',
              'Packet drop count escalated to 18.4% in the last 15 minutes',
              '3 linked high-severity user complaints filed in Physics Lab 302',
            ],
            recommendedFix: 'Force active fan profile boost, dynamically offload 120 client sessions to adjacent Node R-1043, and trigger firmware buffer flush.',
            automatedActionAvailable: true,
            fixActionLabel: 'Execute Thermal Cool-Down & Client Offload',
          },
      timestamp: '10:24 AM',
    },
  ]);

  const handleSendQuery = (userQueryText?: string) => {
    const q = userQueryText || queryInput;
    if (!q.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!userQueryText) setQueryInput('');
    setIsAnalyzing(true);

    setTimeout(() => {
      // Find matching router or default to selected router
      let targetRouter = selectedRouter;
      const lowerQ = q.toLowerCase();

      if (lowerQ.includes('1042') || lowerQ.includes('science')) {
        targetRouter = allRouters.find((r) => r.id === 'R-1042') || allRouters[0];
      } else if (lowerQ.includes('1088') || lowerQ.includes('union') || lowerQ.includes('student')) {
        targetRouter = allRouters.find((r) => r.id === 'R-1088') || allRouters[1];
      } else if (lowerQ.includes('1015') || lowerQ.includes('library')) {
        targetRouter = allRouters.find((r) => r.id === 'R-1015') || allRouters[2];
      } else if (!targetRouter) {
        targetRouter = allRouters[0];
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        insight: {
          routerId: targetRouter.id,
          routerName: targetRouter.name,
          cause: targetRouter.copilotInsight.cause,
          evidence: targetRouter.copilotInsight.evidence,
          recommendedFix: targetRouter.copilotInsight.recommendedFix,
          automatedActionAvailable: targetRouter.copilotInsight.automatedActionAvailable,
          fixActionLabel: targetRouter.copilotInsight.fixActionLabel,
        },
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsAnalyzing(false);
    }, 700);
  };

  const presetQueries = [
    'Why is router R-1042 performing badly?',
    'What is causing latency at Student Union?',
    'Recommend fix for Library North Wing',
  ];

  return (
    <div className="glass-panel rounded-2xl p-5 md:p-6 border border-slate-800 shadow-glass flex flex-col h-full min-h-[500px]">
      
      {/* Copilot Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600/30 to-cyan-500/30 border border-violet-400/40 flex items-center justify-center text-cyan-300 shadow-violet-glow">
            <Bot className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white tracking-tight">Antigravity AI Copilot</h3>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">
                GPT-4o Diagnostic Engine
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Automated root-cause analysis & one-click network remediation
            </p>
          </div>
        </div>
      </div>

      {/* Suggested Quick Preset Chips */}
      <div className="flex flex-wrap gap-2 my-3">
        {presetQueries.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => handleSendQuery(preset)}
            className="px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-cyan-300 text-xs font-medium border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span>"{preset}"</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Feed Area */}
      <div className="flex-1 overflow-y-auto space-y-4 my-2 pr-1 max-h-[420px]">
        {messages.map((msg) => (
          <div key={msg.id} className="flex flex-col gap-1.5">
            {msg.sender === 'user' ? (
              <div className="self-end max-w-[85%] px-4 py-2.5 rounded-2xl rounded-tr-none bg-cyan-500/15 border border-cyan-500/30 text-cyan-100 text-xs font-medium shadow-cyan-glow">
                {msg.text}
              </div>
            ) : (
              <div className="self-start w-full space-y-3">
                {msg.text && (
                  <div className="p-3 rounded-2xl rounded-tl-none bg-slate-900/90 border border-slate-800 text-xs text-slate-200">
                    {msg.text}
                  </div>
                )}

                {msg.insight && (
                  <div className="glass-panel p-4.5 rounded-2xl border border-violet-500/30 bg-slate-950/70 shadow-violet-glow space-y-3.5">
                    {/* Header */}
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                      <span className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5" />
                        AI Diagnostic Analysis for {msg.insight.routerName} ({msg.insight.routerId})
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">{msg.timestamp}</span>
                    </div>

                    {/* Section 1: Cause */}
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                        1. Primary Cause:
                      </span>
                      <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                        <span>{msg.insight.cause}</span>
                      </div>
                    </div>

                    {/* Section 2: Evidence */}
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                        2. Empirical Telemetry Evidence:
                      </span>
                      <ul className="space-y-1.5 pl-1">
                        {msg.insight.evidence.map((ev, i) => (
                          <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                            <span>{ev}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Section 3: Recommended Fix */}
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                        3. Recommended Action Plan:
                      </span>
                      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-xs font-medium">
                        {msg.insight.recommendedFix}
                      </div>
                    </div>

                    {/* Section 4: Automated Trigger Action */}
                    {msg.insight.automatedActionAvailable && (
                      <div className="pt-2">
                        <button
                          onClick={() =>
                            onExecuteAutomatedFix(
                              msg.insight!.routerId,
                              msg.insight!.fixActionLabel || 'Execute AI Remediation'
                            )
                          }
                          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-slate-950 font-extrabold text-xs tracking-wide shadow-cyan-glow flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>{msg.insight.fixActionLabel || 'Execute Automated Remediation'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {isAnalyzing && (
          <div className="flex items-center gap-2 text-xs text-cyan-400 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>Analyzing campus router telemetry, packet trace logs, and active client sessions...</span>
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="mt-auto pt-3 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendQuery();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask Copilot: e.g. 'Why is router R-1042 performing badly?'"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
          />
          <button
            type="submit"
            disabled={!queryInput.trim() || isAnalyzing}
            className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <span>Ask</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

    </div>
  );
};
