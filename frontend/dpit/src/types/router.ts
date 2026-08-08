export type RouterStatus = 'critical' | 'warning' | 'healthy';

export interface MetricPoint {
  time: string;
  throughput: number; // in Mbps
  latency: number; // in ms
  packetLoss: number; // percentage
  clients: number;
}

export interface Complaint {
  id: string;
  user: string;
  role: string;
  timestamp: string;
  text: string;
  severity: 'critical' | 'warning' | 'info';
  affectedArea: string;
}

export interface CopilotInsight {
  cause: string;
  evidence: string[];
  recommendedFix: string;
  automatedActionAvailable: boolean;
  fixActionLabel?: string;
}

export interface RouterData {
  id: string;
  name: string;
  location: string;
  building: string;
  floor: string;
  ip: string;
  mac: string;
  firmware: string;
  model: string;
  healthScore: number; // 0 - 100
  status: RouterStatus;
  latencyMs: number;
  packetLossPercent: number;
  throughputMbps: number;
  activeClients: number;
  temperatureC: number;
  cpuUsagePercent: number;
  uptime: string;
  lastUpdated: string;
  metricsHistory: MetricPoint[];
  complaints: Complaint[];
  copilotInsight: CopilotInsight;
}

export interface SystemOverview {
  totalRouters: number;
  healthyCount: number;
  warningCount: number;
  criticalCount: number;
  avgHealthScore: number;
  avgLatencyMs: number;
  totalThroughputGbps: number;
}
