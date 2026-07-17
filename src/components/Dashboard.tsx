import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { TrendingUp, AlertCircle, CheckCircle2, MinusCircle } from 'lucide-react';

interface DashboardProps {
  stats: {
    total: number;
    added: number;
    deleted: number;
    modified: number;
    highRisk: number;
  };
}

export const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const pieData = [
    { name: 'New', value: stats.added, color: '#22c55e' },
    { name: 'Deleted', value: stats.deleted, color: '#ef4444' },
    { name: 'Modified', value: stats.modified, color: '#eab308' },
  ];

  const trendData = [
    { name: 'Rev.A', total: 120, changes: 0 },
    { name: 'Rev.B', total: 132, changes: 15 },
    { name: 'Rev.C', total: 128, changes: 22 },
  ];

  const kpis = [
    { label: 'Total Components', value: stats.total, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'High Risk Parts', value: stats.highRisk, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Total Changes', value: stats.added + stats.deleted + stats.modified, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Revision Match', value: '92%', icon: MinusCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg ${kpi.bg}`}>
                <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900">{kpi.value}</p>
            <p className="text-sm text-slate-500 font-medium">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Change Type Pie Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-6">Change Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Change Trend Bar Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-6">Revision History Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="total" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="changes" fill="#eab308" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
