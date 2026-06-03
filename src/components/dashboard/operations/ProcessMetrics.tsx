
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { CheckCircle, Clock, AlertTriangle, XCircle } from 'lucide-react';

const metrics = [
  { label: 'Transactions Processed', value: '48,392', change: 12.4, color: 'blue', icon: <CheckCircle size={20} /> },
  { label: 'Avg Processing Time', value: '1.4s', change: -8.2, color: 'green', icon: <Clock size={20} /> },
  { label: 'Pending Queue', value: '234', change: -15.6, color: 'orange', icon: <AlertTriangle size={20} /> },
  { label: 'Failed Transactions', value: '12', change: -24.0, color: 'red', icon: <XCircle size={20} /> },
];

const throughputData = [
  { time: '00:00', transactions: 1200, errors: 5 },
  { time: '04:00', transactions: 800, errors: 2 },
  { time: '08:00', transactions: 3400, errors: 12 },
  { time: '10:00', transactions: 5800, errors: 8 },
  { time: '12:00', transactions: 6200, errors: 15 },
  { time: '14:00', transactions: 5400, errors: 6 },
  { time: '16:00', transactions: 4900, errors: 4 },
  { time: '18:00', transactions: 3200, errors: 3 },
  { time: '20:00', transactions: 2100, errors: 2 },
  { time: '22:00', transactions: 1500, errors: 1 },
];

const colorMap: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-600',
  green: 'bg-green-100 text-green-600',
  orange: 'bg-orange-100 text-orange-600',
  red: 'bg-red-100 text-red-600',
};

export default function ProcessMetrics() {
  return (
    <div className="space-y-6">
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

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-semibold text-gray-900">Transaction Throughput</h3>
            <p className="text-xs text-gray-500 mt-0.5">24-hour transaction volume and error rate</p>
          </div>
          <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-medium">● Live</span>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={throughputData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #e5e7eb', fontSize: 12 }} />
            <Line type="monotone" dataKey="transactions" name="Transactions" stroke="#3b82f6" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            <Line type="monotone" dataKey="errors" name="Errors" stroke="#ef4444" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
