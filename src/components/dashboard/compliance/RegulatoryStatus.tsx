
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Shield, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const metrics = [
  { label: 'Compliance Score', value: '94.2%', change: 1.8, color: 'green', icon: <Shield size={20} /> },
  { label: 'Open Violations', value: '7', change: -30.0, color: 'red', icon: <AlertTriangle size={20} /> },
  { label: 'Resolved This Month', value: '23', change: 15.0, color: 'blue', icon: <CheckCircle size={20} /> },
  { label: 'Pending Reviews', value: '14', change: -5.0, color: 'orange', icon: <Clock size={20} /> },
];

const regulatoryFrameworks = [
  { name: 'SEC Rule 17a-4', status: 'Compliant', score: 98, dueDate: 'Jun 30, 2025' },
  { name: 'FINRA 4370', status: 'Compliant', score: 96, dueDate: 'Mar 31, 2025' },
  { name: 'Dodd-Frank', status: 'Review Needed', score: 82, dueDate: 'Jan 15, 2025' },
  { name: 'MiFID II', status: 'Compliant', score: 91, dueDate: 'Dec 31, 2024' },
  { name: 'GDPR', status: 'Compliant', score: 95, dueDate: 'May 25, 2025' },
  { name: 'SOX Compliance', status: 'Non-Compliant', score: 67, dueDate: 'Overdue' },
];

const monthlyData = [
  { month: 'Jul', violations: 12, resolved: 10 },
  { month: 'Aug', violations: 9, resolved: 11 },
  { month: 'Sep', violations: 14, resolved: 12 },
  { month: 'Oct', violations: 8, resolved: 9 },
  { month: 'Nov', violations: 11, resolved: 14 },
  { month: 'Dec', violations: 7, resolved: 23 },
];

const statusConfig: Record<string, { color: string; bg: string }> = {
  Compliant: { color: 'text-green-700', bg: 'bg-green-100' },
  'Review Needed': { color: 'text-yellow-700', bg: 'bg-yellow-100' },
  'Non-Compliant': { color: 'text-red-700', bg: 'bg-red-100' },
};

const colorMap: Record<string, string> = {
  green: 'bg-green-100 text-green-600',
  red: 'bg-red-100 text-red-600',
  blue: 'bg-blue-100 text-blue-600',
  orange: 'bg-orange-100 text-orange-600',
};

export default function RegulatoryStatus() {
  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-lg ${colorMap[m.color]}`}>{m.icon}</div>
              <span className={`text-xs font-semibold ${m.change >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                {m.change >= 0 ? '+' : ''}{m.change}%
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{m.value}</p>
            <p className="text-xs text-gray-500 mt-1">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Regulatory Frameworks Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-5 border-b border-gray-100">
            <h3 className="text-base font-semibold text-gray-900">Regulatory Frameworks</h3>
            <p className="text-xs text-gray-500 mt-0.5">Compliance status by framework</p>
          </div>
          <div className="divide-y divide-gray-50">
            {regulatoryFrameworks.map((fw) => {
              const cfg = statusConfig[fw.status];
              return (
                <div key={fw.name} className="px-5 py-3.5 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{fw.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Due: {fw.dueDate}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${fw.score}%`,
                          backgroundColor: fw.score >= 90 ? '#10b981' : fw.score >= 75 ? '#f59e0b' : '#ef4444',
                        }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-gray-600 w-8">{fw.score}%</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${cfg.color} ${cfg.bg}`}>
                      {fw.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Violations Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-base font-semibold text-gray-900 mb-1">Violations Trend</h3>
          <p className="text-xs text-gray-500 mb-4">Monthly violations opened vs resolved</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '10px', fontSize: 12 }} />
              <Bar dataKey="violations" name="Opened" fill="#ef4444" radius={[4, 4, 0, 0]} />
              <Bar dataKey="resolved" name="Resolved" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2">
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-2 bg-red-400 rounded inline-block"></span>Opened</span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-2 bg-green-500 rounded inline-block"></span>Resolved</span>
          </div>
        </div>
      </div>
    </div>
  );
}
