'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginInput } from '@/lib/schemas'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Zap, Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [show, setShow] = useState(false)
  const [err, setErr] = useState('')

  // If already logged in, go straight to dashboard
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) router.replace('/dashboard')
    })
  }, [router])

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginInput) => {
    setErr('')
    const { error } = await supabase.auth.signInWithPassword(data)
    if (error) setErr(error.message)
    else router.push('/dashboard')
  }

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-xl bg-amber-400 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold">fastcart</span>
        </div>

        <h1 className="text-xl font-bold text-center mb-1">Sign In</h1>
        <p className="text-sm text-gray-500 text-center mb-6">
          No account?{' '}
          <Link href="/auth/register" className="text-blue-600 font-semibold hover:underline">Create one</Link>
        </p>

        {err && <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 text-sm text-red-600 mb-4">{err}</div>}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Email</label>
            <input {...register('email')} className={`input ${errors.email ? 'input-error' : ''}`} placeholder="you@example.com" />
            {errors.email && <p className="err-msg">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label">Password</label>
            <div className="relative">
              <input {...register('password')} type={show ? 'text' : 'password'} className={`input pr-10 ${errors.password ? 'input-error' : ''}`} placeholder="••••••••" />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="err-msg">{errors.password.message}</p>}
          </div>

          <div className="flex justify-end">
            <Link href="/auth/reset-password" className="text-sm text-blue-600 hover:underline">Forgot password?</Link>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full justify-center py-2.5">
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
