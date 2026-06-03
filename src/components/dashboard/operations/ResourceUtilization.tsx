
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const resources = [
  { name: 'CPU Usage', current: 68, max: 100, unit: '%', status: 'normal' },
  { name: 'Memory', current: 72, max: 100, unit: '%', status: 'warning' },
  { name: 'Storage', current: 45, max: 100, unit: '%', status: 'normal' },
  { name: 'Network I/O', current: 38, max: 100, unit: '%', status: 'normal' },
  { name: 'DB Connections', current: 91, max: 100, unit: '%', status: 'critical' },
];

const teamData = [
  { team: 'Trading Ops', tasks: 42, completed: 38 },
  { team: 'Settlements', tasks: 28, completed: 25 },
  { team: 'Risk Mgmt', tasks: 35, completed: 30 },
  { team: 'Client Ops', tasks: 19, completed: 19 },
  { team: 'IT Support', tasks: 56, completed: 48 },
];

const statusColor: Record<string, string> = {
  normal: 'bg-green-500',
  warning: 'bg-yellow-500',
  critical: 'bg-red-500',
};

const barColor: Record<string, string> = {
  normal: '#10b981',
  warning: '#f59e0b',
  critical: '#ef4444',
};

export default function ResourceUtilization() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Resource Bars */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-base font-semibold text-gray-900 mb-1">System Resources</h3>
        <p className="text-xs text-gray-500 mb-5">Real-time infrastructure utilization</p>
        <div className="space-y-4">
          {resources.map((r) => (
            <div key={r.name}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-gray-700">{r.name}</span>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${statusColor[r.status]}`}></span>
                  <span className="text-sm font-semibold text-gray-900">{r.current}{r.unit}</span>
                </div>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${r.current}%`, backgroundColor: barColor[r.status] }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Utilization Chart */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-base font-semibold text-gray-900 mb-1">Team Task Completion</h3>
        <p className="text-xs text-gray-500 mb-4">Tasks assigned vs completed this week</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={teamData} layout="vertical" barCategoryGap="25%">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis dataKey="team" type="category" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} width={72} />
            <Tooltip contentStyle={{ borderRadius: '10px', fontSize: 12 }} />
            <Bar dataKey="tasks" name="Assigned" fill="#e5e7eb" radius={[0, 4, 4, 0]} />
            <Bar dataKey="completed" name="Completed" fill="#3b82f6" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
