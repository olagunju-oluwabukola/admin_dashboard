'use client'
import { useState } from 'react'
import { useCategories, useCreateCategory, useDeleteCategory } from '@/lib/queries'
import { Plus, Trash2, AlertTriangle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { categorySchema, type CategoryInput } from '@/lib/schemas'
import { slugify } from '@/lib/utils'

const EMOJIS = ['👔','👗','👒','🧵','☀️','💍','🌸','👕','🧢','👟','👜','⌚']
const BG = ['bg-blue-50','bg-pink-50','bg-amber-50','bg-green-50','bg-purple-50','bg-rose-50','bg-cyan-50','bg-orange-50','bg-teal-50','bg-indigo-50','bg-lime-50','bg-sky-50']

const SEED = [
  {id:'1',name:'Men Clothes',    slug:'men-clothes',    product_count:32},
  {id:'2',name:'Women Clothes',  slug:'women-clothes',  product_count:48},
  {id:'3',name:'Accessories',    slug:'accessories',    product_count:45},
  {id:'4',name:'Cotton Clothes', slug:'cotton-clothes', product_count:27},
  {id:'5',name:'Summer Clothes', slug:'summer-clothes', product_count:20},
  {id:'6',name:'Wedding Clothes',slug:'wedding-clothes',product_count:31},
  {id:'7',name:'Spring Collection',slug:'spring-collection',product_count:42},
  {id:'8',name:'Casual Clothes', slug:'casual-clothes', product_count:57},
  {id:'9',name:'Hats',           slug:'hats',           product_count:22},
]

function CreateModal({ onClose }: { onClose: () => void }) {
  const { mutateAsync, isPending } = useCreateCategory()
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<CategoryInput>({
    resolver: zodResolver(categorySchema),
    defaultValues: { is_visible: true },
  })
  const name = watch('name', '')
  const onSubmit = async (data: CategoryInput) => {
    try { await mutateAsync(data); onClose() } catch (e) { console.error(e) }
  }
  return (
    <div className="modal-bg">
      <div className="modal">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-semibold text-lg">Add Category</h2>
          <div className="flex gap-2">
            <button onClick={onClose} className="btn btn-outline text-sm">Cancel</button>
            <button onClick={handleSubmit(onSubmit)} disabled={isPending} className="btn btn-primary text-sm">{isPending?'Saving…':'Save'}</button>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="label">Name</label>
            <input {...register('name')} className={`input ${errors.name?'input-error':''}`} placeholder="Category name"
              onChange={e=>{ register('name').onChange(e); setValue('slug', slugify(e.target.value)) }}/>
            {errors.name && <p className="err-msg">{errors.name.message}</p>}
          </div>
          <div>
            <label className="label">Slug</label>
            <input {...register('slug')} className="input" placeholder="auto-generated"/>
          </div>
          <div>
            <label className="label">Description</label>
            <textarea {...register('description')} rows={2} className="input resize-none" placeholder="Optional description…"/>
          </div>
          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input type="checkbox" {...register('is_visible')} defaultChecked/> Visible on site
          </label>
        </div>
      </div>
    </div>
  )
}

export default function CategoriesPage() {
  const [show, setShow] = useState(false)
  const { data: dbCats = [] } = useCategories()
  const cats = dbCats.length > 0 ? dbCats : SEED

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="page-title">Categories</h1>
        <button onClick={()=>setShow(true)} className="btn btn-primary"><Plus className="w-4 h-4"/>Add Category</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {cats.map((c: any, i: number) => (
          <div key={c.id} className="card overflow-hidden hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer group">
            <div className={`h-28 ${BG[i%BG.length]} flex items-center justify-center relative`}>
              <span className="text-5xl">{EMOJIS[i%EMOJIS.length]}</span>
            </div>
            <div className="p-3">
              <p className="font-semibold text-sm">{c.name}</p>
              <p className="text-xs text-gray-400">{c.product_count ?? 0} items</p>
            </div>
          </div>
        ))}
        <button onClick={()=>setShow(true)} className="card flex flex-col items-center justify-center h-40 border-dashed hover:border-blue-400 hover:bg-blue-50 transition-colors">
          <Plus className="w-6 h-6 text-blue-500 mb-1"/>
          <span className="text-sm font-medium text-blue-600">Add Category</span>
        </button>
      </div>

      {show && <CreateModal onClose={()=>setShow(false)}/>}
    </div>
  )
}
