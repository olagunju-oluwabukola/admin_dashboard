'use client'
import { useState } from 'react'
import { useOrders } from '@/lib/queries'
import { fmt } from '@/lib/utils'
import { Plus, Search, Download, ChevronLeft, ChevronRight } from 'lucide-react'

const MOCK = [
  { order_number:'#12512B', created_at:'May 5, 4:20 PM', customer:{first_name:'Tom',last_name:'Anderson'},      payment_status:'Paid',    order_status:'Ready',    total:49.90 },
  { order_number:'#12523C', created_at:'May 5, 4:15 PM', customer:{first_name:'Jayden',last_name:'Walker'},     payment_status:'Paid',    order_status:'Ready',    total:34.36 },
  { order_number:'#51232A', created_at:'May 5, 4:15 PM', customer:{first_name:'Inez',last_name:'Kim'},          payment_status:'Paid',    order_status:'Ready',    total:5.51  },
  { order_number:'#23534D', created_at:'May 5, 4:12 PM', customer:{first_name:'Francisco',last_name:'Henry'},   payment_status:'Paid',    order_status:'Shipped',  total:29.74 },
  { order_number:'#51323C', created_at:'May 5, 4:12 PM', customer:{first_name:'Violet',last_name:'Phillips'},   payment_status:'Paid',    order_status:'Shipped',  total:23.06 },
  { order_number:'#35622A', created_at:'May 5, 4:12 PM', customer:{first_name:'Rosetta',last_name:'Becker'},    payment_status:'Paid',    order_status:'Shipped',  total:87.44 },
  { order_number:'#34232D', created_at:'May 5, 4:10 PM', customer:{first_name:'Dean',last_name:'Love'},         payment_status:'Paid',    order_status:'Ready',    total:44.55 },
  { order_number:'#56212D', created_at:'May 5, 4:08 PM', customer:{first_name:'Nettie',last_name:'Tyler'},      payment_status:'Paid',    order_status:'Ready',    total:36.79 },
  { order_number:'#76543E', created_at:'May 5, 4:08 PM', customer:{first_name:'Lora',last_name:'Weaver'},       payment_status:'Paid',    order_status:'Shipped',  total:28.78 },
  { order_number:'#12512B', created_at:'May 5, 4:05 PM', customer:{first_name:'Vincent',last_name:'Cannon'},    payment_status:'Paid',    order_status:'Shipped',  total:96.46 },
  { order_number:'#12523C', created_at:'May 5, 4:05 PM', customer:{first_name:'Nettie',last_name:'Palmer'},     payment_status:'Paid',    order_status:'Received', total:25.53 },
  { order_number:'#23534D', created_at:'May 5, 4:04 PM', customer:{first_name:'Miguel',last_name:'Harris'},     payment_status:'Pending', order_status:'Ready',    total:50.54 },
  { order_number:'#12523C', created_at:'May 5, 4:04 PM', customer:{first_name:'Angel',last_name:'Conner'},      payment_status:'Pending', order_status:'Ready',    total:63.47 },
  { order_number:'#51232A', created_at:'May 5, 4:03 PM', customer:{first_name:'Rosalie',last_name:'Singleton'}, payment_status:'Pending', order_status:'Received', total:91.63 },
]

const payBadge: Record<string,string> = { Paid:'badge-paid', Pending:'badge-pending', Refunded:'badge-refunded' }
const ordBadge: Record<string,string>  = { Ready:'badge-ready', Shipped:'badge-shipped', Received:'badge-received', Cancelled:'badge-pending' }

export default function OrdersPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<number[]>([])

  const toggle = (i: number) => setSelected(p => p.includes(i) ? p.filter(x=>x!==i) : [...p,i])

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="page-title">Orders</h1>
        <div className="flex gap-2">
          <button className="btn btn-outline"><Download className="w-4 h-4"/>Export</button>
          <button className="btn btn-primary"><Plus className="w-4 h-4"/>Add Order</button>
        </div>
      </div>

      <div className="card">
        <div className="flex flex-wrap items-center gap-3 p-4 border-b border-gray-100">
          <select className="input" style={{width:'140px'}}>
            <option>All Status</option>
            <option>Ready</option><option>Shipped</option><option>Received</option>
          </select>
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search orders…" className="input pl-9"/>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="tbl">
            <thead>
              <tr>
                <th style={{width:40}}><input type="checkbox" onChange={e=>setSelected(e.target.checked ? MOCK.map((_,i)=>i) : [])}/></th>
                <th>Order</th><th>Date</th><th>Customer</th><th>Payment</th><th>Status</th><th>Total</th>
              </tr>
            </thead>
            <tbody>
              {MOCK.map((o,i)=>(
                <tr key={i} style={selected.includes(i)?{background:'#eff6ff'}:{}}>
                  <td><input type="checkbox" checked={selected.includes(i)} onChange={()=>toggle(i)}/></td>
                  <td className="font-semibold text-blue-600">{o.order_number}</td>
                  <td className="text-gray-500 text-xs">{o.created_at}</td>
                  <td className="font-medium">{o.customer.first_name} {o.customer.last_name}</td>
                  <td><span className={payBadge[o.payment_status]}>{o.payment_status}</span></td>
                  <td><span className={ordBadge[o.order_status]}>{o.order_status}</span></td>
                  <td className="font-bold">{fmt(o.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between p-4 border-t border-gray-100">
          <div className="flex items-center gap-1">
            <button className="page-btn" onClick={()=>setPage(p=>Math.max(1,p-1))}><ChevronLeft className="w-4 h-4"/></button>
            {[1,2,3,4,5].map(n=>(
              <button key={n} className={`page-btn ${page===n?'active':''}`} onClick={()=>setPage(n)}>{n}</button>
            ))}
            <span className="px-2 text-gray-400">…</span>
            <button className="page-btn">24</button>
            <button className="page-btn" onClick={()=>setPage(p=>p+1)}><ChevronRight className="w-4 h-4"/></button>
          </div>
          <p className="text-sm text-gray-500">274 Results</p>
        </div>
      </div>
    </div>
  )
}
