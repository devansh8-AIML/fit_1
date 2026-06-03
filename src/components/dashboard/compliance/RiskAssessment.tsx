
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';

const riskData = [
  { category: 'Market Risk', score: 72 },
  { category: 'Credit Risk', score: 58 },
  { category: 'Operational', score: 85 },
  { category: 'Liquidity', score: 91 },
  { category: 'Regulatory', score: 94 },
  { category: 'Reputational', score: 88 },
];

const riskItems = [
  { id: 'R-001', description: 'Concentration risk in tech sector positions', level: 'High', impact: 'Financial', owner: 'Risk Team', due: 'Dec 31' },
  { id: 'R-002', description: 'AML transaction monitoring gap identified', level: 'Critical', impact: 'Regulatory', owner: 'Compliance', due: 'Dec 15' },
  { id: 'R-003', description: 'Outdated KYC documentation for 34 clients', level: 'Medium', impact: 'Regulatory', owner: 'Client Ops', due: 'Jan 15' },
  { id: 'R-004', description: 'Third-party vendor risk assessment overdue', level: 'Medium', impact: 'Operational', owner: 'IT Security', due: 'Jan 30' },
  { id: 'R-005', description: 'Insider trading policy acknowledgement pending', level: 'Low', impact: 'Legal', owner: 'HR', due: 'Feb 28' },
];

const levelColor: Record<string, string> = {
  Critical: 'bg-red-100 text-red-700',
  High: 'bg-orange-100 text-orange-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Low: 'bg-blue-100 text-blue-700',
};

export default function RiskAssessment() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Risk Radar */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-base font-semibold text-gray-900 mb-1">Risk Matrix</h3>
        <p className="text-xs text-gray-500 mb-4">Current risk scores by category (higher = safer)</p>
        <ResponsiveContainer width="100%" height={220}>
          <RadarChart data={riskData}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="category" tick={{ fontSize: 10, fill: '#6b7280' }} />
            <Radar name="Risk Score" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.15} strokeWidth={2} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: 12 }} formatter={(val: number) => [`${val}/100`, 'Score']} />
          </RadarChart>
        </ResponsiveContainer>
        <div className="space-y-2 mt-2">
          {riskData.map((r) => (
            <div key={r.category} className="flex items-center justify-between">
              <span className="text-xs text-gray-600">{r.category}</span>
              <div className="flex items-center gap-2">
                <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${r.score}%` }} />
                </div>
                <span className="text-xs font-semibold text-gray-700">{r.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Register */}
      <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-5 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">Risk Register</h3>
          <p className="text-xs text-gray-500 mt-0.5">Active risks requiring attention</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['ID', 'Description', 'Level', 'Impact', 'Owner', 'Due Date'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {riskItems.map((r) => (
                <tr key={r.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3.5 font-mono text-xs text-gray-500">{r.id}</td>
                  <td className="px-4 py-3.5 text-gray-800 max-w-xs">{r.description}</td>
                  <td className="px-4 py-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${levelColor[r.level]}`}>{r.level}</span>
                  </td>
                  <td className="px-4 py-3.5 text-gray-600 text-xs">{r.impact}</td>
                  <td className="px-4 py-3.5 text-gray-600 text-xs">{r.owner}</td>
                  <td className="px-4 py-3.5 text-gray-600 text-xs">{r.due}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
