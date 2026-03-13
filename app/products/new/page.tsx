'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { productSchema, type ProductInput } from '@/lib/schemas'
import { useCreateProduct } from '@/lib/queries'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Upload, X } from 'lucide-react'

const CATS = ['Women','Men','T-Shirt','Hoodie','Dress','Accessories','Hats']

export default function NewProductPage() {
  const router = useRouter()
  const { mutateAsync, isPending } = useCreateProduct()
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')
  const [options, setOptions] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: { status: 'active', is_digital: false, inventory: 0, tags: [] },
  })

  const onSubmit = async (data: ProductInput) => {
    try { await mutateAsync({ ...data, tags }); router.push('/products') }
    catch (e) { console.error(e) }
  }

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) { setTags([...tags, tagInput.trim()]); setTagInput('') }
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/products" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-4 h-4"/>
        </Link>
        <h1 className="page-title">Add Product</h1>
        <div className="ml-auto flex gap-2">
          <Link href="/products" className="btn btn-outline">Cancel</Link>
          <button onClick={handleSubmit(onSubmit)} disabled={isPending} className="btn btn-primary">
            {isPending ? 'Saving…' : 'Save'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Left */}
        <div className="xl:col-span-2 space-y-5">
          <div className="card p-5">
            <h2 className="font-semibold mb-4">Information</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Product Name</label>
                <input {...register('name')} className={`input ${errors.name?'input-error':''}`} placeholder="e.g. Summer T-Shirt"/>
                {errors.name && <p className="err-msg">{errors.name.message}</p>}
              </div>
              <div>
                <label className="label">Description</label>
                <textarea {...register('description')} rows={3} className="input resize-none" placeholder="Product description…"/>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h2 className="font-semibold mb-4">Images</h2>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 mx-auto text-gray-300 mb-2"/>
              <p className="text-sm font-medium text-gray-600">Add File</p>
              <p className="text-xs text-gray-400">Or drag and drop</p>
            </div>
          </div>

          <div className="card p-5">
            <h2 className="font-semibold mb-4">Price</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Product Price</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                  <input {...register('price',{valueAsNumber:true})} type="number" step="0.01" className="input pl-7" placeholder="0.00"/>
                </div>
              </div>
              <div>
                <label className="label">Compare Price</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                  <input {...register('compare_price',{valueAsNumber:true})} type="number" step="0.01" className="input pl-7" placeholder="0.00"/>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold">Product Options</h2>
              <button type="button" onClick={()=>setOptions(!options)} className={`toggle ${options?'on':''}`}/>
            </div>
            {options && (
              <div className="border border-gray-100 rounded-xl p-4">
                <p className="text-sm font-medium mb-3">Option 1 — Size</p>
                <div className="flex gap-2 flex-wrap">
                  {['XS','S','M','L','XL'].map(s=>(
                    <span key={s} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-lg">{s}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right */}
        <div className="space-y-5">
          <div className="card p-5">
            <h2 className="font-semibold mb-3">Inventory</h2>
            <label className="label">Stock Quantity</label>
            <input {...register('inventory',{valueAsNumber:true})} type="number" className="input" placeholder="0"/>
          </div>

          <div className="card p-5">
            <h2 className="font-semibold mb-3">Status</h2>
            <select {...register('status')} className="input">
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="out_of_stock">Out of Stock</option>
            </select>
          </div>

          <div className="card p-5">
            <h2 className="font-semibold mb-3">Categories</h2>
            <div className="space-y-2">
              {CATS.map(c=>(
                <label key={c} className="flex items-center gap-2 cursor-pointer text-sm hover:bg-gray-50 rounded-lg px-1 py-1">
                  <input type="checkbox" className="rounded"/> {c}
                </label>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h2 className="font-semibold mb-3">Tags</h2>
            <div className="flex gap-2 mb-2">
              <input value={tagInput} onChange={e=>setTagInput(e.target.value)}
                onKeyDown={e=>{ if(e.key==='Enter'){e.preventDefault();addTag()} }}
                className="input flex-1" placeholder="Add tag…"/>
              <button type="button" onClick={addTag} className="btn btn-outline px-3">+</button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {tags.map(t=>(
                <span key={t} className="flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-medium px-2 py-1 rounded-lg">
                  {t}
                  <button type="button" onClick={()=>setTags(tags.filter(x=>x!==t))}><X className="w-3 h-3"/></button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
