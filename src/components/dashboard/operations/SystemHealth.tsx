
import { CheckCircle, AlertCircle, XCircle, RefreshCw } from 'lucide-react';

const services = [
  { name: 'Trading Engine', status: 'operational', uptime: '99.98%', latency: '12ms', lastCheck: '30s ago' },
  { name: 'Portfolio Valuation', status: 'operational', uptime: '99.95%', latency: '45ms', lastCheck: '30s ago' },
  { name: 'Market Data Feed', status: 'degraded', uptime: '98.12%', latency: '320ms', lastCheck: '30s ago' },
  { name: 'Client Portal API', status: 'operational', uptime: '99.99%', latency: '28ms', lastCheck: '30s ago' },
  { name: 'Settlement System', status: 'operational', uptime: '99.87%', latency: '67ms', lastCheck: '30s ago' },
  { name: 'Risk Calculator', status: 'incident', uptime: '97.40%', latency: 'N/A', lastCheck: '5m ago' },
  { name: 'Reporting Engine', status: 'operational', uptime: '99.91%', latency: '134ms', lastCheck: '30s ago' },
  { name: 'Auth Service', status: 'operational', uptime: '100%', latency: '8ms', lastCheck: '30s ago' },
];

const statusConfig: Record<string, { icon: React.ReactNode; label: string; color: string; bg: string }> = {
  operational: { icon: <CheckCircle size={14} />, label: 'Operational', color: 'text-green-600', bg: 'bg-green-100' },
  degraded: { icon: <AlertCircle size={14} />, label: 'Degraded', color: 'text-yellow-600', bg: 'bg-yellow-100' },
  incident: { icon: <XCircle size={14} />, label: 'Incident', color: 'text-red-600', bg: 'bg-red-100' },
};

const incidents = [
  { time: '14:32', service: 'Risk Calculator', message: 'Service unresponsive — auto-restart initiated', severity: 'high' },
  { time: '12:15', service: 'Market Data Feed', message: 'Elevated latency detected from upstream provider', severity: 'medium' },
  { time: '09:02', service: 'Trading Engine', message: 'Scheduled maintenance completed successfully', severity: 'info' },
];

const incidentColors: Record<string, string> = {
  high: 'border-l-red-500 bg-red-50',
  medium: 'border-l-yellow-500 bg-yellow-50',
  info: 'border-l-blue-500 bg-blue-50',
};

export default function SystemHealth() {
  const operational = services.filter((s) => s.status === 'operational').length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Services Grid */}
      <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-gray-900">Service Health</h3>
            <p className="text-xs text-gray-500 mt-0.5">{operational}/{services.length} services operational</p>
          </div>
          <button className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 font-medium">
            <RefreshCw size={13} /> Refresh
          </button>
        </div>
        <div className="divide-y divide-gray-50">
          {services.map((s) => {
            const cfg = statusConfig[s.status];
            return (
              <div key={s.name} className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${cfg.color} ${cfg.bg}`}>
                    {cfg.icon} {cfg.label}
                  </span>
                  <span className="text-sm font-medium text-gray-800">{s.name}</span>
                </div>
                <div className="flex items-center gap-6 text-xs text-gray-500">
                  <span>Uptime: <strong className="text-gray-800">{s.uptime}</strong></span>
                  <span>Latency: <strong className="text-gray-800">{s.latency}</strong></span>
                  <span className="hidden sm:block">{s.lastCheck}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Incidents */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h3 className="text-base font-semibold text-gray-900 mb-1">Recent Incidents</h3>
        <p className="text-xs text-gray-500 mb-4">Last 24 hours</p>
        <div className="space-y-3">
          {incidents.map((inc, i) => (
            <div key={i} className={`border-l-4 pl-3 py-2 pr-2 rounded-r-lg ${incidentColors[inc.severity]}`}>
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-xs font-semibold text-gray-800">{inc.service}</span>
                <span className="text-xs text-gray-400">{inc.time}</span>
              </div>
              <p className="text-xs text-gray-600">{inc.message}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100 text-center">
          <button className="text-xs text-blue-600 font-medium hover:underline">View all incidents →</button>
        </div>
      </div>
    </div>
  );
}
