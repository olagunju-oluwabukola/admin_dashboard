'use client'
import { Download } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const growth = [
  {m:'Jan',n:120,r:80},{m:'Feb',n:150,r:90},{m:'Mar',n:180,r:110},{m:'Apr',n:200,r:130},
  {m:'May',n:220,r:150},{m:'Jun',n:250,r:170},{m:'Jul',n:280,r:190},{m:'Aug',n:260,r:200},
  {m:'Sep',n:300,r:220},{m:'Oct',n:320,r:240},{m:'Nov',n:350,r:260},{m:'Dec',n:400,r:280},
]
const aov = [
  {m:'Jan',v:42},{m:'Feb',v:38},{m:'Mar',v:45},{m:'Apr',v:50},
  {m:'May',v:48},{m:'Jun',v:52},{m:'Jul',v:58},{m:'Aug',v:55},
  {m:'Sep',v:62},{m:'Oct',v:68},{m:'Nov',v:72},{m:'Dec',v:65},
]
const devices = [{d:'Mobile',p:60},{d:'Desktop',p:28},{d:'Tablet',p:9},{d:'Other',p:3}]

const stats = [
  {label:'Existing Items',value:'5,653',change:'-25%',up:false},
  {label:'Online Users',  value:'1,050',change:'-5.0%',up:false},
  {label:'Visitors',      value:'9,504',change:'+5.38%',up:true},
  {label:'Total Revenue', value:'5,423',change:'+5.38%',up:true},
]

export default function ReportsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="page-title">Reports</h1>
        <button className="btn btn-primary"><Download className="w-4 h-4"/>Export</button>
      </div>

      {/* Customer Growth */}
      <div className="card p-5 mb-5">
        <h2 className="font-semibold mb-4">Customer Growth</h2>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={growth}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
            <XAxis dataKey="m" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:11}} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{fontSize:12,borderRadius:8}}/>
            <Bar dataKey="n" name="New"       fill="#bfdbfe" radius={[3,3,0,0]} stackId="a"/>
            <Bar dataKey="r" name="Returning" fill="#2563eb" radius={[3,3,0,0]} stackId="a"/>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {stats.map(s=>(
          <div key={s.label} className="stat-card">
            <div>
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className="text-xl font-bold mt-1">{s.value}</p>
              <p className={`text-xs font-semibold mt-0.5 ${s.up?'text-green-600':'text-red-500'}`}>{s.change}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Sales Goal */}
        <div className="card p-5">
          <h2 className="font-semibold mb-4">Sales Goal</h2>
          <div className="flex justify-center mb-4">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32" fill="none" stroke="#f1f5f9" strokeWidth="3"/>
                <path d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32" fill="none" stroke="#2563eb" strokeWidth="3" strokeDasharray="75 25"/>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center"><span className="text-2xl font-bold">75%</span></div>
            </div>
          </div>
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Goal</span><span className="font-semibold">$70,000</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Achieved</span><span className="font-semibold text-green-600">30%</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Remaining</span><span className="font-semibold text-red-500">$5,000</span></div>
          </div>
        </div>

        {/* AOV */}
        <div className="card p-5">
          <h2 className="font-semibold mb-1">Average Order Value</h2>
          <p className="text-xs text-gray-500 mb-3">Avg: <span className="font-semibold">$49.90</span></p>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={aov}>
              <XAxis dataKey="m" tick={{fontSize:10}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{fontSize:11,borderRadius:8}} formatter={(v:any)=>[`$${v}`,'AOV']}/>
              <Line dataKey="v" stroke="#2563eb" strokeWidth={2} dot={false}/>
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Visits by Device */}
        <div className="card p-5">
          <h2 className="font-semibold mb-4">Visits by Device</h2>
          <div className="space-y-3">
            {devices.map(d=>(
              <div key={d.d}>
                <div className="flex justify-between text-xs mb-1"><span>{d.d}</span><span className="font-semibold">{d.p}%</span></div>
                <div className="h-1.5 bg-gray-100 rounded-full"><div className="h-full bg-blue-600 rounded-full" style={{width:`${d.p}%`}}/></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
