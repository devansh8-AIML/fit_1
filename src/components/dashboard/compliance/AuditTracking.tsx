
import { FileText, User, Settings, AlertCircle, CheckCircle, Download } from 'lucide-react';

const auditLogs = [
  { id: 'AUD-2847', timestamp: '2024-12-15 14:32:18', user: 'sarah.chen', action: 'Portfolio Rebalance', resource: 'Client ACC-1042', category: 'Trade', status: 'Approved' },
  { id: 'AUD-2846', timestamp: '2024-12-15 13:58:44', user: 'james.okafor', action: 'Report Generated', resource: 'Q4 Compliance Report', category: 'Report', status: 'Completed' },
  { id: 'AUD-2845', timestamp: '2024-12-15 13:22:09', user: 'admin.system', action: 'Config Change', resource: 'AML Thresholds', category: 'System', status: 'Alert' },
  { id: 'AUD-2844', timestamp: '2024-12-15 12:47:55', user: 'priya.sharma', action: 'Large Transaction', resource: 'ACC-0821 $2.4M wire', category: 'Trade', status: 'Flagged' },
  { id: 'AUD-2843', timestamp: '2024-12-15 11:15:30', user: 'compliance.bot', action: 'KYC Verification', resource: 'Client ACC-1150', category: 'KYC', status: 'Completed' },
  { id: 'AUD-2842', timestamp: '2024-12-15 10:32:11', user: 'mei.zhang', action: 'Client Onboarding', resource: 'New Client ACC-1251', category: 'KYC', status: 'Approved' },
  { id: 'AUD-2841', timestamp: '2024-12-15 09:48:22', user: 'admin.system', action: 'Backup Completed', resource: 'Daily Data Backup', category: 'System', status: 'Completed' },
];

const statusConfig: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  Approved: { icon: <CheckCircle size={13} />, color: 'text-green-700', bg: 'bg-green-100' },
  Completed: { icon: <CheckCircle size={13} />, color: 'text-blue-700', bg: 'bg-blue-100' },
  Alert: { icon: <AlertCircle size={13} />, color: 'text-orange-700', bg: 'bg-orange-100' },
  Flagged: { icon: <AlertCircle size={13} />, color: 'text-red-700', bg: 'bg-red-100' },
};

const categoryIcon: Record<string, React.ReactNode> = {
  Trade: <FileText size={14} />,
  Report: <FileText size={14} />,
  System: <Settings size={14} />,
  KYC: <User size={14} />,
};

const stats = [
  { label: 'Total Logs Today', value: '2,847' },
  { label: 'Flagged Events', value: '3' },
  { label: 'Avg Response Time', value: '4.2m' },
  { label: 'Audit Coverage', value: '100%' },
];

export default function AuditTracking() {
  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-xl font-bold text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Audit Log Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-gray-900">Audit Trail</h3>
            <p className="text-xs text-gray-500 mt-0.5">Real-time activity log — all actions are immutably recorded</p>
          </div>
          <button className="flex items-center gap-1.5 text-xs text-blue-600 border border-blue-200 hover:bg-blue-50 px-3 py-1.5 rounded-lg font-medium transition-colors">
            <Download size={13} /> Export
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {['Audit ID', 'Timestamp', 'User', 'Action', 'Resource', 'Category', 'Status'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => {
                const cfg = statusConfig[log.status];
                return (
                  <tr key={log.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3.5 font-mono text-xs text-gray-500">{log.id}</td>
                    <td className="px-4 py-3.5 text-xs text-gray-500 whitespace-nowrap">{log.timestamp}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center">
                          <User size={11} className="text-gray-500" />
                        </div>
                        <span className="text-xs text-gray-700">{log.user}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-gray-800 font-medium">{log.action}</td>
                    <td className="px-4 py-3.5 text-xs text-gray-600">{log.resource}</td>
                    <td className="px-4 py-3.5">
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        {categoryIcon[log.category]} {log.category}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium w-fit ${cfg.color} ${cfg.bg}`}>
                        {cfg.icon} {log.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 flex items-center justify-between border-t border-gray-100">
          <p className="text-xs text-gray-500">Showing 7 of 2,847 entries today</p>
          <button className="text-xs text-blue-600 font-medium hover:underline">Load more →</button>
        </div>
      </div>
    </div>
  );
}
