'use client'
import { useState } from 'react'
import { useConversations, useMessages, useSendMessage } from '@/lib/queries'
import { initials } from '@/lib/utils'
import { Send, Plus, Search, Phone, Video, MoreHorizontal } from 'lucide-react'

const CONVS = [
  {id:'1',name:'Tom Anderson',  msg:"I wonder when there's going to be something new?", time:'10:20 AM',unread:true},
  {id:'2',name:'Luis Pittman',  msg:"Oh ok... can you confirm me for the delivery time?", time:'9:54 AM', active:true},
  {id:'3',name:'Abhiyan Talcot',msg:'Thank you for being interested in our launching products.', time:'8:32 AM'},
  {id:'4',name:'Barry George',  msg:'Image shared', time:'8:00 AM'},
  {id:'5',name:'Gregg Taylor',  msg:'Thank you!', time:'Yesterday'},
]

const MSGS = [
  {id:'1',from:'Luis Pittman', text:"Can you confirm me for the delivery time? I've been waiting over a week.", time:'9:50 AM',me:false},
  {id:'2',from:'Me',           text:"Let me check that for you right now.", time:'9:52 AM',me:true},
  {id:'3',from:'Luis Pittman', text:"Here is the order confirmation I received.",   time:'9:54 AM',me:false},
]

export default function InboxPage() {
  const [active,setActive] = useState('2')
  const [msg,setMsg] = useState('')

  const conv = CONVS.find(c=>c.id===active)

  return (
    <div>
      <h1 className="page-title mb-4">Inbox</h1>
      <div className="card overflow-hidden" style={{height:'calc(100vh - 180px)',minHeight:500}}>
        <div className="flex h-full">
          {/* List */}
          <div className="w-72 border-r border-gray-100 flex flex-col shrink-0">
            <div className="p-3 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
                <input placeholder="Search…" className="input pl-9 text-sm"/>
              </div>
            </div>
            <div className="overflow-y-auto flex-1">
              {CONVS.map(c=>(
                <button key={c.id} onClick={()=>setActive(c.id)}
                  className={`w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors ${active===c.id?'bg-blue-50 border-l-2 border-l-blue-600':''}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0">
                      {initials(c.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <p className="font-semibold text-sm">{c.name}</p>
                        <span className="text-xs text-gray-400">{c.time}</span>
                      </div>
                      <p className="text-xs text-gray-400 truncate">{c.msg}</p>
                    </div>
                    {c.unread && <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0"/>}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat */}
          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                  {conv ? initials(conv.name) : 'U'}
                </div>
                <div>
                  <p className="font-semibold text-sm">{conv?.name}</p>
                  <p className="text-xs text-green-500">Online</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button className="p-2 rounded-lg hover:bg-gray-100"><Phone className="w-4 h-4 text-gray-500"/></button>
                <button className="p-2 rounded-lg hover:bg-gray-100"><Video className="w-4 h-4 text-gray-500"/></button>
                <button className="p-2 rounded-lg hover:bg-gray-100"><MoreHorizontal className="w-4 h-4 text-gray-500"/></button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {MSGS.map(m=>(
                <div key={m.id} className={`flex ${m.me?'justify-end':'justify-start'} gap-2`}>
                  {!m.me && (
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0 mt-auto">
                      {initials(m.from)}
                    </div>
                  )}
                  <div className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm ${m.me?'bg-blue-600 text-white rounded-br-sm':'bg-gray-100 text-gray-800 rounded-bl-sm'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <input value={msg} onChange={e=>setMsg(e.target.value)}
                  onKeyDown={e=>{ if(e.key==='Enter'&&msg.trim()) setMsg('') }}
                  placeholder="Write a message…" className="input flex-1 text-sm"/>
                <button onClick={()=>setMsg('')} disabled={!msg.trim()}
                  className="w-9 h-9 bg-blue-600 text-white rounded-lg flex items-center justify-center disabled:opacity-40 hover:bg-blue-700">
                  <Send className="w-4 h-4"/>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
