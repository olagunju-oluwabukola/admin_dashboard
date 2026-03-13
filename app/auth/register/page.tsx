'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema, type RegisterInput } from '@/lib/schemas'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'
import { Zap, Eye, EyeOff } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const [show, setShow] = useState(false)
  const [err, setErr] = useState('')
  const [emailSent, setEmailSent] = useState(false)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterInput) => {
    setErr('')
    const { data: authData, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: { data: { first_name: data.first_name, last_name: data.last_name } },
    })
    if (error) { setErr(error.message); return }
    if (authData.session) { router.push('/dashboard'); return }
    setEmailSent(true)
  }

  if (emailSent) return (
    <div className="auth-bg">
      <div className="auth-card" style={{textAlign:'center'}}>
        <div style={{width:56,height:56,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px'}} className='bg-blue-100'>
          <span style={{fontSize:28}} className=''>🎉</span>
        </div>
        <h1 className="text-xl font-bold mb-2">Confirm Your Email</h1>
        <p className="text-sm text-gray-500 mb-5">We sent a confirmation link to your email. Click it then sign in. Check spam if needed.</p>
        <Link href="/auth/login" className="btn btn-primary w-full justify-center py-2.5" style={{display:'flex'}}>Go to Sign In</Link>

      </div>
    </div>
  )

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-xl bg-amber-400 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold">fastcart</span>
        </div>

        <h1 className="text-xl font-bold text-center mb-1">Create Account</h1>
        <p className="text-sm text-gray-500 text-center mb-6">
          Already have one?{' '}
          <Link href="/auth/login" className="text-blue-600 font-semibold hover:underline">Sign in</Link>
        </p>

        {err && <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 text-sm text-red-600 mb-4">{err}</div>}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">First Name</label>
              <input {...register('first_name')} className={`input ${errors.first_name ? 'input-error' : ''}`} placeholder="John" />
              {errors.first_name && <p className="err-msg">{errors.first_name.message}</p>}
            </div>
            <div>
              <label className="label">Last Name</label>
              <input {...register('last_name')} className={`input ${errors.last_name ? 'input-error' : ''}`} placeholder="Doe" />
              {errors.last_name && <p className="err-msg">{errors.last_name.message}</p>}
            </div>
          </div>

          <div>
            <label className="label">Email</label>
            <input {...register('email')} type="email" className={`input ${errors.email ? 'input-error' : ''}`} placeholder="you@example.com" />
            {errors.email && <p className="err-msg">{errors.email.message}</p>}
          </div>

          <div>
            <label className="label">Password</label>
            <div className="relative">
              <input {...register('password')} type={show ? 'text' : 'password'} className={`input pr-10 ${errors.password ? 'input-error' : ''}`} placeholder="Min 8 characters" />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="err-msg">{errors.password.message}</p>}
          </div>

          <div>
            <label className="label">Confirm Password</label>
            <input {...register('confirm_password')} type="password" className={`input ${errors.confirm_password ? 'input-error' : ''}`} placeholder="Confirm password" />
            {errors.confirm_password && <p className="err-msg">{errors.confirm_password.message}</p>}
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full justify-center py-2.5">
            {isSubmitting ? 'Creating account…' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  )
}
