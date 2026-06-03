
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const performanceData = [
  { month: 'Jan', returns: 4.2, benchmark: 3.8 },
  { month: 'Feb', returns: 2.1, benchmark: 2.5 },
  { month: 'Mar', returns: -1.4, benchmark: -0.8 },
  { month: 'Apr', returns: 5.6, benchmark: 4.2 },
  { month: 'May', returns: 3.8, benchmark: 3.1 },
  { month: 'Jun', returns: 1.9, benchmark: 2.2 },
];

const allocationData = [
  { name: 'Equities', value: 45, color: '#3b82f6' },
  { name: 'Fixed Income', value: 30, color: '#8b5cf6' },
  { name: 'Real Estate', value: 12, color: '#10b981' },
  { name: 'Alternatives', value: 8, color: '#f59e0b' },
  { name: 'Cash', value: 5, color: '#6b7280' },
];

const insights = [
  { label: 'Alpha Generated', value: '+1.8%', desc: 'vs S&P 500 benchmark', positive: true },
  { label: 'Sharpe Ratio', value: '1.42', desc: 'Risk-adjusted returns', positive: true },
  { label: 'Max Drawdown', value: '-3.2%', desc: 'Peak to trough loss', positive: false },
  { label: 'Win Rate', value: '68%', desc: 'Months beating benchmark', positive: true },
];

export default function PerformanceInsights() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Monthly Returns Chart */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-base font-semibold text-gray-900 mb-1">Monthly Returns</h3>
        <p className="text-xs text-gray-500 mb-5">Portfolio vs benchmark returns (%)</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={performanceData} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} unit="%" />
            <Tooltip
              contentStyle={{ borderRadius: '10px', border: '1px solid #e5e7eb', fontSize: 12 }}
              formatter={(val: number) => [`${val}%`, '']}
            />
            <Bar dataKey="returns" name="Portfolio" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="benchmark" name="Benchmark" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-2">
          <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-2 bg-blue-500 rounded inline-block"></span>Portfolio</span>
          <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-2 bg-gray-200 rounded inline-block"></span>Benchmark</span>
        </div>
      </div>

      {/* Asset Allocation */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-base font-semibold text-gray-900 mb-1">Asset Allocation</h3>
        <p className="text-xs text-gray-500 mb-2">Average portfolio composition</p>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={allocationData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={2}
              dataKey="value"
            >
              {allocationData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(val: number) => [`${val}%`, '']} contentStyle={{ borderRadius: '10px', fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="grid grid-cols-2 gap-1.5 mt-2">
          {allocationData.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></span>
              <span className="text-xs text-gray-600">{item.name}</span>
              <span className="text-xs font-semibold text-gray-900 ml-auto">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Key Insights */}
      <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Key Performance Metrics</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {insights.map((item) => (
            <div key={item.label} className="p-4 bg-gray-50 rounded-xl">
              <p className="text-xs text-gray-500 mb-1">{item.label}</p>
              <p className={`text-xl font-bold ${item.positive ? 'text-green-600' : 'text-red-500'}`}>{item.value}</p>
              <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
