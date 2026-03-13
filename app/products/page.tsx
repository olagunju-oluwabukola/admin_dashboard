'use client'
import { useState } from 'react'
import { useProducts, useDeleteProduct } from '@/lib/queries'
import { fmt } from '@/lib/utils'
import { Plus, Search, Download, Trash2, AlertTriangle } from 'lucide-react'
import Link from 'next/link'

const MOCK = [
  { id:'1', name:'Men Grey Hoodie',        category:'Hoodies', inventory:86, status:'active',      price:49.90 },
  { id:'2', name:'Women Striped T-Shirt',  category:'T-Shirt', inventory:98, status:'active',      price:34.90 },
  { id:'3', name:'Women White T-Shirt',    category:'T-Shirt', inventory:70, status:'active',      price:40.90 },
  { id:'4', name:'Men White T-Shirt',      category:'T-Shirt', inventory:32, status:'active',      price:49.90 },
  { id:'5', name:'Women Red T-Shirt',      category:'T-Shirt', inventory:12, status:'active',      price:34.90 },
  { id:'6', name:'Men Black Hoodie',       category:'Hoodies', inventory:0,  status:'out_of_stock',price:54.90 },
  { id:'7', name:'Women Summer Dress',     category:'T-Shirt', inventory:0,  status:'out_of_stock',price:64.90 },
]

export default function ProductsPage() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [del, setDel] = useState<any>(null)

  const filtered = MOCK.filter(p =>
    (filter==='all' || (filter==='in_stock' && p.inventory>0) || (filter==='out' && p.inventory===0)) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="page-title">Products</h1>
        <div className="flex gap-2">
          <button className="btn btn-outline"><Download className="w-4 h-4"/>Export</button>
          <Link href="/products/new" className="btn btn-primary"><Plus className="w-4 h-4"/>Add Product</Link>
        </div>
      </div>

      <div className="card">
        <div className="flex flex-wrap items-center gap-3 p-4 border-b border-gray-100">
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            {[['all','All'],['in_stock','In Stock'],['out','Out of Stock']].map(([v,l])=>(
              <button key={v} onClick={()=>setFilter(v)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${filter===v?'bg-white shadow-sm':'text-gray-500 hover:text-gray-700'}`}>
                {l}
              </button>
            ))}
          </div>
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products…" className="input pl-9"/>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="tbl">
            <thead><tr>
              <th style={{width:40}}><input type="checkbox"/></th>
              <th>Product</th><th>Inventory</th><th>Price</th><th>Status</th><th></th>
            </tr></thead>
            <tbody>
              {filtered.map(p=>(
                <tr key={p.id}>
                  <td><input type="checkbox"/></td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center text-lg">👕</div>
                      <div>
                        <p className="font-semibold text-sm">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-sm">{p.inventory > 0 ? `${p.inventory} in stock` : <span className="badge-pending">Out of Stock</span>}</td>
                  <td className="font-bold">{fmt(p.price)}</td>
                  <td><span className={p.status==='active'?'badge-active':p.status==='draft'?'badge-draft':'badge-expired'}>{p.status}</span></td>
                  <td>
                    <button onClick={()=>setDel(p)} className="p-1.5 text-gray-400 hover:text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4"/>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {del && (
        <div className="modal-bg">
          <div className="modal p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500"/>
              </div>
              <h3 className="font-bold">Delete Product</h3>
            </div>
            <p className="text-sm text-gray-500 mb-5">Are you sure you want to delete <strong>{del.name}</strong>? This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={()=>setDel(null)} className="btn btn-outline flex-1 justify-center">Cancel</button>
              <button onClick={()=>setDel(null)} className="btn btn-danger flex-1 justify-center">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
