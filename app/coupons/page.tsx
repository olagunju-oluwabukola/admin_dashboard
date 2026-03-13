'use client'
import { useState } from 'react'
import { useCoupons, useCreateCoupon, useDeleteCoupon } from '@/lib/queries'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { couponSchema, type CouponInput } from '@/lib/schemas'
import { Plus, Search, Tag, Trash2 } from 'lucide-react'

const SEED = [
  {id:'1',code:'SUMMER20',    type:'percentage',   value:20, used_count:12,status:'active', starts_at:'2022-02-06',expires_at:'2022-02-12'},
  {id:'2',code:'FREESHIP',    type:'free_shipping',value:0,  used_count:12,status:'active', starts_at:'2022-02-05',expires_at:'2022-02-11'},
  {id:'3',code:'WOMEN5',      type:'percentage',   value:5,  used_count:10,status:'active', starts_at:'2020-04-15',expires_at:'2021-04-15'},
  {id:'4',code:'SUMMER10',    type:'percentage',   value:10, used_count:8, status:'expired',starts_at:'2020-04-12',expires_at:'2020-04-26'},
  {id:'5',code:'SHIP2024',    type:'free_shipping',value:0,  used_count:18,status:'expired',starts_at:'2020-04-12',expires_at:'2020-04-26'},
  {id:'6',code:'WINTERDEAL',  type:'fixed',        value:15, used_count:5, status:'expired',starts_at:'2020-11-14',expires_at:'2021-01-14'},
]

const TYPES = [
  {id:'fixed',label:'Fixed Discount',icon:'$'},
  {id:'percentage',label:'Percentage',icon:'%'},
  {id:'free_shipping',label:'Free Shipping',icon:'🚚'},
  {id:'point',label:'Point Discount',icon:'⭐'},
]

function CreateModal({onClose}:{onClose:()=>void}) {
  const {mutateAsync,isPending} = useCreateCoupon()
  const [type,setType] = useState('fixed')
  const {register,handleSubmit,formState:{errors}} = useForm<CouponInput>({
    resolver:zodResolver(couponSchema),
    defaultValues:{type:'fixed',value:0},
  })
  const onSubmit = async(d:CouponInput) => { try{await mutateAsync({...d,type:type as any});onClose()}catch(e){console.error(e)} }
  return (
    <div className="modal-bg">
      <div className="modal">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-semibold text-lg">Create Coupon</h2>
          <div className="flex gap-2">
            <button onClick={onClose} className="btn btn-outline text-sm">Cancel</button>
            <button onClick={handleSubmit(onSubmit)} disabled={isPending} className="btn btn-primary text-sm">{isPending?'Saving…':'Save'}</button>
          </div>
        </div>
        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Coupon Code</label><input {...register('code')} className="input" placeholder="SUMMER20"/>{errors.code&&<p className="err-msg">{errors.code.message}</p>}</div>
            <div><label className="label">Value</label><input {...register('value',{valueAsNumber:true})} type="number" className="input" placeholder="0"/></div>
          </div>
          <div>
            <label className="label">Type</label>
            <div className="grid grid-cols-2 gap-2">
              {TYPES.map(t=>(
                <button key={t.id} type="button" onClick={()=>setType(t.id)}
                  className={`flex items-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all ${type===t.id?'border-blue-600 bg-blue-50 text-blue-700':'border-gray-200 hover:border-gray-300'}`}>
                  <span>{t.icon}</span>{t.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Start Date</label><input {...register('starts_at')} type="date" className="input"/>{errors.starts_at&&<p className="err-msg">{errors.starts_at.message}</p>}</div>
            <div><label className="label">End Date</label><input {...register('expires_at')} type="date" className="input"/>{errors.expires_at&&<p className="err-msg">{errors.expires_at.message}</p>}</div>
          </div>
          <div><label className="label">Min Purchase</label><input {...register('min_purchase',{valueAsNumber:true})} type="number" className="input" placeholder="0.00"/></div>
        </div>
      </div>
    </div>
  )
}

export default function CouponsPage() {
  const [show,setShow] = useState(false)
  const [search,setSearch] = useState('')
  const [tab,setTab] = useState('all')
  const {data:db} = useCoupons({search})
  const {mutate:del} = useDeleteCoupon()
  const items = (db?.data?.length ? db.data : SEED) as any[]
  const filtered = items.filter((c:any)=>(tab==='all'||c.status===tab)&&c.code.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="page-title">Coupons</h1>
        <button onClick={()=>setShow(true)} className="btn btn-primary"><Plus className="w-4 h-4"/>Create</button>
      </div>

      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 border-b border-gray-100">
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            {[['all','All'],['active','Active'],['expired','Expired']].map(([v,l])=>(
              <button key={v} onClick={()=>setTab(v)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${tab===v?'bg-white shadow-sm':'text-gray-500 hover:text-gray-700'}`}>{l}</button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…" className="input pl-9 w-48"/>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="tbl">
            <thead><tr><th>Code</th><th>Type</th><th>Value</th><th>Uses</th><th>Status</th><th>Expires</th><th></th></tr></thead>
            <tbody>
              {filtered.map((c:any)=>(
                <tr key={c.id}>
                  <td><div className="flex items-center gap-2"><Tag className="w-4 h-4 text-gray-400"/><span className="font-semibold">{c.code}</span></div></td>
                  <td className="text-gray-500 capitalize text-sm">{c.type.replace('_',' ')}</td>
                  <td className="font-semibold">{c.type==='percentage'?`${c.value}%`:c.type==='free_shipping'?'Free':`$${c.value}`}</td>
                  <td className="text-sm">{c.used_count} times</td>
                  <td><span className={c.status==='active'?'badge-active':'badge-expired'}>{c.status}</span></td>
                  <td className="text-xs text-gray-400">{c.expires_at?.slice(0,10)}</td>
                  <td><button onClick={()=>del(c.id)} className="p-1.5 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4"/></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {show && <CreateModal onClose={()=>setShow(false)}/>}
    </div>
  )
}
