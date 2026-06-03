
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Users, PieChart, Target } from 'lucide-react';

const mockData = {
  metrics: [
    { label: 'Total AUM', value: '$2.4B', change: 8.2, period: 'from last month', icon: <DollarSign size={20} />, color: 'blue' },
    { label: 'Active Clients', value: '1,247', change: 3.1, period: 'from last month', icon: <Users size={20} />, color: 'green' },
    { label: 'Avg Portfolio Size', value: '$1.93M', change: 5.0, period: 'from last month', icon: <PieChart size={20} />, color: 'purple' },
    { label: 'YTD Performance', value: '+12.4%', change: 2.3, period: 'vs benchmark', icon: <Target size={20} />, color: 'orange' },
  ],
  chartData: [
    { month: 'Jan', value: 2200, benchmark: 2100 },
    { month: 'Feb', value: 2350, benchmark: 2180 },
    { month: 'Mar', value: 2280, benchmark: 2200 },
    { month: 'Apr', value: 2420, benchmark: 2250 },
    { month: 'May', value: 2380, benchmark: 2280 },
    { month: 'Jun', value: 2510, benchmark: 2310 },
    { month: 'Jul', value: 2490, benchmark: 2340 },
    { month: 'Aug', value: 2600, benchmark: 2370 },
    { month: 'Sep', value: 2650, benchmark: 2400 },
    { month: 'Oct', value: 2720, benchmark: 2430 },
    { month: 'Nov', value: 2580, benchmark: 2460 },
    { month: 'Dec', value: 2800, benchmark: 2490 },
  ],
};

const colorMap: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-600',
  green: 'bg-green-100 text-green-600',
  purple: 'bg-purple-100 text-purple-600',
  orange: 'bg-orange-100 text-orange-600',
};

export default function PortfolioSummary() {
  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockData.metrics.map((m) => (
          <div
            key={m.label}
            className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-lg ${colorMap[m.color]}`}>{m.icon}</div>
              <span
                className={`flex items-center gap-1 text-xs font-semibold ${
                  m.change >= 0 ? 'text-green-600' : 'text-red-500'
                }`}
              >
                {m.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {m.change >= 0 ? '+' : ''}{m.change}%
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{m.value}</p>
            <p className="text-xs text-gray-500 mt-1">{m.label}</p>
            <p className="text-xs text-gray-400">{m.period}</p>
          </div>
        ))}
      </div>

      {/* AUM Trend Chart */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-semibold text-gray-900">AUM Trend</h3>
            <p className="text-xs text-gray-500 mt-0.5">Assets under management vs benchmark (in $M)</p>
          </div>
          <select className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 outline-none">
            <option>2024</option>
            <option>2023</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={mockData.chartData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="aumGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="benchGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ borderRadius: '10px', border: '1px solid #e5e7eb', fontSize: 12 }}
              formatter={(val: number) => [`$${val}M`, '']}
            />
            <Area type="monotone" dataKey="value" name="AUM" stroke="#3b82f6" strokeWidth={2} fill="url(#aumGrad)" dot={false} activeDot={{ r: 4 }} />
            <Area type="monotone" dataKey="benchmark" name="Benchmark" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="4 4" fill="url(#benchGrad)" dot={false} activeDot={{ r: 4 }} />
          </AreaChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-2">
          <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-0.5 bg-blue-500 inline-block rounded"></span>AUM</span>
          <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-0.5 bg-purple-500 inline-block rounded border-dashed"></span>Benchmark</span>
        </div>
      </div>
    </div>
  );
}
