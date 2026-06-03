
import { useState } from 'react';
import { Search, Filter, TrendingUp, TrendingDown, MoreHorizontal, ChevronUp, ChevronDown } from 'lucide-react';

const clients = [
  { id: 1, name: 'Alexandra Reynolds', type: 'Ultra HNW', portfolio: 124200000, change: 15.2, risk: 'Conservative', advisor: 'Sarah Chen', status: 'Active' },
  { id: 2, name: 'Marcus Wellington', type: 'HNW', portfolio: 45800000, change: 8.7, risk: 'Moderate', advisor: 'Sarah Chen', status: 'Active' },
  { id: 3, name: 'Priya Sharma', type: 'HNW', portfolio: 38500000, change: -2.1, risk: 'Aggressive', advisor: 'Sarah Chen', status: 'Review' },
  { id: 4, name: 'Jonathan Pierce', type: 'Mass Affluent', portfolio: 12400000, change: 11.4, risk: 'Moderate', advisor: 'Sarah Chen', status: 'Active' },
  { id: 5, name: 'Mei-Ling Zhang', type: 'Ultra HNW', portfolio: 218700000, change: 6.8, risk: 'Conservative', advisor: 'Sarah Chen', status: 'Active' },
  { id: 6, name: 'Robert Sinclair', type: 'HNW', portfolio: 67300000, change: -4.3, risk: 'Aggressive', advisor: 'Sarah Chen', status: 'At Risk' },
  { id: 7, name: 'Fatima Al-Rashid', type: 'Mass Affluent', portfolio: 8900000, change: 9.2, risk: 'Moderate', advisor: 'Sarah Chen', status: 'Active' },
];

const statusColor: Record<string, string> = {
  Active: 'bg-green-100 text-green-700',
  Review: 'bg-yellow-100 text-yellow-700',
  'At Risk': 'bg-red-100 text-red-700',
};

const riskColor: Record<string, string> = {
  Conservative: 'bg-blue-100 text-blue-700',
  Moderate: 'bg-purple-100 text-purple-700',
  Aggressive: 'bg-orange-100 text-orange-700',
};

export default function ClientList() {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<'name' | 'portfolio' | 'change'>('portfolio');
  const [sortAsc, setSortAsc] = useState(false);

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) setSortAsc(!sortAsc);
    else { setSortField(field); setSortAsc(false); }
  };

  const filtered = clients
    .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.type.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const dir = sortAsc ? 1 : -1;
      if (sortField === 'name') return dir * a.name.localeCompare(b.name);
      if (sortField === 'portfolio') return dir * (a.portfolio - b.portfolio);
      return dir * (a.change - b.change);
    });

  const SortIcon = ({ field }: { field: typeof sortField }) =>
    sortField === field ? (
      sortAsc ? <ChevronUp size={12} /> : <ChevronDown size={12} />
    ) : null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-gray-900">Client Portfolio</h3>
          <p className="text-xs text-gray-500 mt-0.5">{clients.length} clients · Total AUM $535.8M</p>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2">
            <Search size={14} className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search clients..."
              className="bg-transparent text-sm outline-none text-gray-700 w-36"
            />
          </div>
          <button className="flex items-center gap-1.5 border border-gray-200 text-gray-600 px-3 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors">
            <Filter size={14} /> Filter
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              {[
                { label: 'Client', field: 'name' },
                { label: 'Type', field: null },
                { label: 'Portfolio Value', field: 'portfolio' },
                { label: 'YTD Change', field: 'change' },
                { label: 'Risk Profile', field: null },
                { label: 'Status', field: null },
                { label: '', field: null },
              ].map((col, i) => (
                <th
                  key={i}
                  onClick={() => col.field && handleSort(col.field as typeof sortField)}
                  className={`text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide ${col.field ? 'cursor-pointer hover:text-gray-700' : ''}`}
                >
                  <span className="flex items-center gap-1">
                    {col.label}
                    {col.field && <SortIcon field={col.field as typeof sortField} />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((client) => (
              <tr key={client.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {client.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                    <span className="font-medium text-gray-900">{client.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-gray-500">{client.type}</td>
                <td className="px-5 py-3.5 font-semibold text-gray-900">
                  ${(client.portfolio / 1000000).toFixed(1)}M
                </td>
                <td className="px-5 py-3.5">
                  <span className={`flex items-center gap-1 font-semibold text-xs ${client.change >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {client.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {client.change >= 0 ? '+' : ''}{client.change}%
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${riskColor[client.risk]}`}>
                    {client.risk}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[client.status]}`}>
                    {client.status}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreHorizontal size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-5 py-3 flex items-center justify-between">
        <p className="text-xs text-gray-500">Showing {filtered.length} of {clients.length} clients</p>
        <div className="flex gap-1">
          {[1, 2, 3].map((n) => (
            <button key={n} className={`w-7 h-7 text-xs rounded-lg ${n === 1 ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>{n}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
