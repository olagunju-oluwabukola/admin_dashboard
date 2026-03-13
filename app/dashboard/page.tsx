'use client'
import { useDashboardStats } from '@/lib/queries'
import { fmt, fmtNum } from '@/lib/utils'
import { DollarSign, ShoppingCart, Users, Eye, TrendingUp, Settings } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const ordersChart = [
  { t: '4am', a: 8, b: 12 }, { t: '5am', a: 12, b: 18 }, { t: '6am', a: 15, b: 22 },
  { t: '7am', a: 20, b: 34 }, { t: '8am', a: 28, b: 30 }, { t: '9am', a: 35, b: 45 },
  { t: '10am', a: 30, b: 42 }, { t: '11am', a: 25, b: 35 }, { t: '1pm', a: 28, b: 32 },
  { t: '2pm', a: 25, b: 30 }, { t: '3pm', a: 22, b: 28 },
]

const salesChart = [
  { d: '12', v: 1200 }, { d: '13', v: 1800 }, { d: '14', v: 2525 },
  { d: '15', v: 1900 }, { d: '16', v: 2200 }, { d: '17', v: 1700 }, { d: '18', v: 2000 },
]

const transactions = [
  { name: 'Jagarnath S.', date: '24.05.2023', amount: 124.97, status: 'Paid' },
  { name: 'Anand G.',     date: '23.05.2023', amount: 55.42,  status: 'Pending' },
  { name: 'Kartik S.',    date: '23.05.2023', amount: 89.90,  status: 'Paid' },
  { name: 'Rakesh S.',    date: '22.05.2023', amount: 144.94, status: 'Pending' },
  { name: 'Anup S.',      date: '22.05.2023', amount: 70.52,  status: 'Paid' },
]

const topProducts = [
  { name: 'Men Grey Hoodie',       price: 49.90, units: 204 },
  { name: 'Women Striped T-Shirt', price: 34.90, units: 155 },
  { name: 'Women White T-Shirt',   price: 40.90, units: 120 },
  { name: 'Men White T-Shirt',     price: 49.90, units: 204 },
  { name: 'Women Red T-Shirt',     price: 34.90, units: 155 },
]

export default function DashboardPage() {
  const { data: stats } = useDashboardStats()

  const cards = [
    { label: 'Total Revenue',  value: fmt(stats?.revenue ?? 10.54),      change: '+22.45%', icon: DollarSign, color: 'bg-green-100 text-green-600' },
    { label: 'Orders',         value: fmtNum(stats?.orders ?? 1056),      change: '+15.34%', icon: ShoppingCart, color: 'bg-blue-100 text-blue-600' },
    { label: 'Unique Visits',  value: fmtNum(5420),                       change: '+10.24%', icon: Eye,          color: 'bg-amber-100 text-amber-600' },
    { label: 'New Users',      value: fmtNum(1650),                       change: '+15.34%', icon: Users,        color: 'bg-purple-100 text-purple-600' },
    { label: 'Existing Users', value: fmtNum(stats?.customers ?? 9653),   change: '+22.45%', icon: TrendingUp,   color: 'bg-indigo-100 text-indigo-600' },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="page-title">Dashboard</h1>
        <button className="btn btn-outline"><Settings className="w-4 h-4" /> Manage</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        {cards.map(c => (
          <div key={c.label} className="stat-card">
            <div>
              <p className="text-xs text-gray-500 mb-1">{c.label}</p>
              <p className="text-xl font-bold">{c.value}</p>
              <p className="text-xs text-green-600 font-semibold mt-0.5">{c.change}</p>
            </div>
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${c.color}`}>
              <c.icon className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold">Orders Over Time</h2>
              <div className="flex gap-4 mt-1">
                <span className="text-2xl font-bold">645 <span className="text-xs text-gray-400 font-normal">May 22</span></span>
                <span className="text-2xl font-bold">472 <span className="text-xs text-gray-400 font-normal">May 21</span></span>
              </div>
            </div>
            <select className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none">
              <option>Last 12 Hours</option>
              <option>Last 24 Hours</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={ordersChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="t" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Line dataKey="a" name="May 21" stroke="#cbd5e1" strokeWidth={2} dot={false} />
              <Line dataKey="b" name="May 22" stroke="#2563eb" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold mb-1">Last 7 Days Sales</h2>
          <p className="text-2xl font-bold">1,259 <span className="text-xs font-normal text-gray-500">items sold</span></p>
          <p className="text-xl font-bold text-green-600 mb-3">$12,546</p>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={salesChart}>
              <XAxis dataKey="d" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="v" fill="#2563eb" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="card">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="font-semibold">Recent Transactions</h2>
          </div>
          <table className="tbl">
            <thead><tr><th>Name</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>
              {transactions.map((t, i) => (
                <tr key={i}>
                  <td className="font-medium">{t.name}</td>
                  <td className="text-gray-500">{t.date}</td>
                  <td className="font-semibold">{fmt(t.amount)}</td>
                  <td><span className={t.status === 'Paid' ? 'badge-paid' : 'badge-pending'}>{t.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="font-semibold">Top Products by Units Sold</h2>
          </div>
          <table className="tbl">
            <thead><tr><th>Name</th><th>Price</th><th>Units</th></tr></thead>
            <tbody>
              {topProducts.map((p, i) => (
                <tr key={i}>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">{i+1}</div>
                      <span className="font-medium text-sm">{p.name}</span>
                    </div>
                  </td>
                  <td>{fmt(p.price)}</td>
                  <td className="font-bold">{p.units}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
