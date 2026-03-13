'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { resetSchema, type ResetInput } from '@/lib/schemas'
import { supabase } from '@/lib/supabase'
import { useState } from 'react'
import Link from 'next/link'
import { Zap } from 'lucide-react'

export default function ResetPage() {
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState('')

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ResetInput>({
    resolver: zodResolver(resetSchema),
  })

  const onSubmit = async (data: ResetInput) => {
    setErr('')
    const { error } = await supabase.auth.resetPasswordForEmail(data.email)
    if (error) setErr(error.message)
    else setSent(true)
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

        <h1 className="text-xl font-bold text-center mb-1">Password Reset</h1>

        {sent ? (
          <div className="text-center py-4">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3 text-3xl">✉️</div>
            <p className="text-sm text-gray-500 mb-4">Check your email for a reset link.</p>
            <Link href="/auth/login" className="text-blue-600 font-semibold hover:underline text-sm">Back to login</Link>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-500 text-center mb-6">Enter your email and we'll send a reset link.</p>
            {err && <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 text-sm text-red-600 mb-4">{err}</div>}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="label">Email</label>
                <input {...register('email')} type="email" className={`input ${errors.email ? 'input-error' : ''}`} placeholder="you@example.com" />
                {errors.email && <p className="err-msg">{errors.email.message}</p>}
              </div>
              <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full justify-center py-2.5">
                {isSubmitting ? 'Sending…' : 'Send Reset Link'}
              </button>
            </form>
            <p className="text-center text-sm text-gray-500 mt-4">
              <Link href="/auth/login" className="text-blue-600 hover:underline">Back to login</Link>
            </p>
          </>
        )}
      </div>
    </div>
  )
}
