'use client'
import { useState } from 'react'
import { useCustomers, useCreateCustomer } from '@/lib/queries'
import { fmt, initials } from '@/lib/utils'
import { Plus, Search, Download } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { customerSchema, type CustomerInput } from '@/lib/schemas'

const TABS = ['All Customers','New','Returning','VIP']
const SEED = [
  {id:'1',first_name:'Rakesh',  last_name:'Mishra',  email:'r@example.com',  city:'Jharkhand',   total_orders:2,  total_spent:154.74},
  {id:'2',first_name:'Lakshme', last_name:'Shafi',   email:'l@example.com',  city:'Najrangabad', total_orders:16, total_spent:520.98},
  {id:'3',first_name:'Dinesh',  last_name:'Shi',     email:'d@example.com',  city:'East York',   total_orders:1,  total_spent:45.40},
  {id:'4',first_name:'Kenna',   last_name:'Jadav',   email:'k@example.com',  city:'South Alexa', total_orders:1,  total_spent:58.12},
  {id:'5',first_name:'Konde',   last_name:'Radu',    email:'ko@example.com', city:'Durga Nandal',total_orders:0,  total_spent:0},
  {id:'6',first_name:'Randhir', last_name:'Kamv',    email:'rk@example.com', city:'Faridabad',   total_orders:5,  total_spent:519.08},
  {id:'7',first_name:'Khushi',  last_name:'Kumari',  email:'kh@example.com', city:'Port Kalfyu', total_orders:10, total_spent:250.60},
  {id:'8',first_name:'Robi',    last_name:'Kumar',   email:'ro@example.com', city:'Kiyakuwa',    total_orders:2,  total_spent:0},
]

function AddModal({ onClose }: { onClose: () => void }) {
  const { mutateAsync, isPending } = useCreateCustomer()
  const { register, handleSubmit, formState: { errors } } = useForm<CustomerInput>({ resolver: zodResolver(customerSchema) })
  const onSubmit = async (d: CustomerInput) => { try { await mutateAsync(d); onClose() } catch(e){console.error(e)} }
  return (
    <div className="modal-bg">
      <div className="modal">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-semibold text-lg">Add Customer</h2>
          <div className="flex gap-2">
            <button onClick={onClose} className="btn btn-outline text-sm">Cancel</button>
            <button onClick={handleSubmit(onSubmit)} disabled={isPending} className="btn btn-primary text-sm">{isPending?'Saving…':'Save'}</button>
          </div>
        </div>
        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">First Name</label><input {...register('first_name')} className="input" placeholder="John"/>{errors.first_name&&<p className="err-msg">{errors.first_name.message}</p>}</div>
            <div><label className="label">Last Name</label><input {...register('last_name')} className="input" placeholder="Doe"/></div>
          </div>
          <div><label className="label">Email</label><input {...register('email')} type="email" className="input" placeholder="john@example.com"/>{errors.email&&<p className="err-msg">{errors.email.message}</p>}</div>
          <div><label className="label">Phone</label><input {...register('phone')} className="input" placeholder="+1 555 0000"/></div>
          <div><label className="label">Address</label><input {...register('address')} className="input" placeholder="Street address"/></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">City</label><input {...register('city')} className="input" placeholder="City"/></div>
            <div><label className="label">Country</label><input {...register('country')} className="input" placeholder="Country"/></div>
          </div>
          <div><label className="label">Notes</label><textarea {...register('notes')} rows={2} className="input resize-none" placeholder="Notes about customer…"/></div>
        </div>
      </div>
    </div>
  )
}

export default function CustomersPage() {
  const [tab, setTab] = useState(0)
  const [search, setSearch] = useState('')
  const [show, setShow] = useState(false)
  const { data: dbCustomers } = useCustomers({ search })
  const customers = (dbCustomers?.data?.length ? dbCustomers.data : SEED) as any[]
  const filtered = customers.filter(c => `${c.first_name} ${c.last_name}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="page-title">Customers</h1>
        <div className="flex gap-2">
          <button className="btn btn-outline"><Download className="w-4 h-4"/>Export</button>
          <button onClick={()=>setShow(true)} className="btn btn-primary"><Plus className="w-4 h-4"/>Add Customer</button>
        </div>
      </div>

      <div className="card">
        <div className="flex overflow-x-auto border-b border-gray-100">
          {TABS.map((t,i)=>(
            <button key={t} onClick={()=>setTab(i)}
              className={`px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${tab===i?'border-blue-600 text-blue-600':'border-transparent text-gray-500 hover:text-gray-700'}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="p-4 border-b border-gray-100">
          <div className="relative max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…" className="input pl-9"/>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="tbl">
            <thead><tr><th>Name</th><th>City</th><th>Orders</th><th>Spent</th></tr></thead>
            <tbody>
              {filtered.map((c:any)=>(
                <tr key={c.id} className="cursor-pointer">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                        {initials(`${c.first_name} ${c.last_name}`)}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{c.first_name} {c.last_name}</p>
                        <p className="text-xs text-gray-400">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-gray-500 text-sm">{c.city ?? '—'}</td>
                  <td className="text-sm">{c.total_orders ?? 0}</td>
                  <td className="font-semibold text-sm">{c.total_spent ? fmt(c.total_spent) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {show && <AddModal onClose={()=>setShow(false)}/>}
    </div>
  )
}
