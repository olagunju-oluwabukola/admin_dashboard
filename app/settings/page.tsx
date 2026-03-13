'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { profileSchema, type ProfileInput } from '@/lib/schemas'
import { useCurrentUser } from '@/lib/queries'
import { supabase } from '@/lib/supabase'
import { Upload, Check } from 'lucide-react'

const TABS = ['Profile','Notifications','Accounts','Security']

const NOTIFS = [
  {id:'offers',  label:'Personalized Offers',   desc:'Receive offers suited for you',          on:true},
  {id:'webinar', label:'Online Webinars',        desc:'Get notified about upcoming webinars',   on:true},
  {id:'features',label:'New Features',           desc:'Updates about latest products/features', on:true},
  {id:'security',label:'Security and Billing',   desc:'Get notified about security policy',     on:false},
  {id:'mkt',     label:'Marketing',              desc:'Receive marketing emails from partners', on:false},
]

function Toggle({on,onChange}:{on:boolean;onChange:(v:boolean)=>void}) {
  return <button type="button" onClick={()=>onChange(!on)} className={`toggle ${on?'on':''}`}/>
}

export default function SettingsPage() {
  const [tab,setTab] = useState(0)
  const [notifs,setNotifs] = useState(NOTIFS)
  const [saved,setSaved] = useState(false)
  const { data: user } = useCurrentUser()

  const {register,handleSubmit,formState:{errors}} = useForm<ProfileInput>({
    resolver:zodResolver(profileSchema),
    defaultValues:{
      first_name: user?.profile?.first_name ?? '',
      last_name:  user?.profile?.last_name  ?? '',
      email:      user?.email ?? '',
      language:'English', timezone:'GMT+00:00',
    },
  })

  const onSubmit = async(d:ProfileInput) => {
    if (!user) return
    await supabase.from('profiles').update({ first_name: d.first_name, last_name: d.last_name, phone: d.phone, bio: d.bio, location: d.location, language: d.language, timezone: d.timezone }).eq('id', user.id)
    setSaved(true); setTimeout(()=>setSaved(false),2000)
  }

  const toggleNotif = (id:string,v:boolean) => setNotifs(p=>p.map(n=>n.id===id?{...n,on:v}:n))

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="page-title">Settings</h1>
        <div className="flex gap-2">
          <button className="btn btn-outline">Cancel</button>
          <button onClick={handleSubmit(onSubmit)} className="btn btn-primary">
            {saved ? <><Check className="w-4 h-4"/>Saved</> : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {TABS.map((t,i)=>(
            <button key={t} onClick={()=>setTab(i)}
              className={`px-5 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${tab===i?'border-blue-600 text-blue-600':'border-transparent text-gray-500 hover:text-gray-700'}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="p-6">
          {tab===0 && (
            <div className="max-w-xl space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xl font-bold">AD</div>
                <button className="btn btn-outline text-sm"><Upload className="w-4 h-4"/>Upload Photo</button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">First Name</label><input {...register('first_name')} className="input"/>{errors.first_name&&<p className="err-msg">{errors.first_name.message}</p>}</div>
                <div><label className="label">Last Name</label><input {...register('last_name')} className="input"/></div>
              </div>
              <div><label className="label">Email</label><input {...register('email')} type="email" className="input"/>{errors.email&&<p className="err-msg">{errors.email.message}</p>}</div>
              <div><label className="label">Phone</label><input {...register('phone')} className="input" placeholder="+1 555 0000"/></div>
              <div><label className="label">Bio</label><textarea {...register('bio')} rows={3} className="input resize-none" placeholder="Tell us about yourself…"/></div>
              <div><label className="label">Location</label><input {...register('location')} className="input" placeholder="City, Country"/></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Language</label>
                  <select {...register('language')} className="input"><option>English</option><option>Spanish</option><option>French</option></select>
                </div>
                <div><label className="label">Timezone</label>
                  <select {...register('timezone')} className="input"><option>GMT+00:00</option><option>GMT+05:30</option><option>GMT-05:00</option></select>
                </div>
              </div>
            </div>
          )}

          {tab===1 && (
            <div className="max-w-md space-y-1">
              {notifs.map(n=>(
                <div key={n.id} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
                  <div><p className="font-medium text-sm">{n.label}</p><p className="text-xs text-gray-400 mt-0.5">{n.desc}</p></div>
                  <Toggle on={n.on} onChange={v=>toggleNotif(n.id,v)}/>
                </div>
              ))}
            </div>
          )}

          {tab===2 && (
            <div className="max-w-md space-y-2">
              {['Google','Facebook','Twitter','Stripe'].map(a=>(
                <div key={a} className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center font-bold text-sm">{a[0]}</div>
                    <p className="font-medium text-sm">{a}</p>
                  </div>
                  <button className="btn btn-outline text-sm py-1.5">Connect</button>
                </div>
              ))}
            </div>
          )}

          {tab===3 && (
            <div className="max-w-md space-y-5">
              <div>
                <h3 className="font-semibold mb-3">Change Password</h3>
                <div className="space-y-3">
                  <div><label className="label">Current Password</label><input type="password" className="input"/></div>
                  <div><label className="label">New Password</label><input type="password" className="input"/></div>
                  <div><label className="label">Confirm New Password</label><input type="password" className="input"/></div>
                  <button className="btn btn-primary">Update Password</button>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div><p className="font-medium text-sm">2FA is disabled</p><p className="text-xs text-gray-400">Enable for extra security</p></div>
                  <button className="btn btn-primary text-sm">Enable</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
