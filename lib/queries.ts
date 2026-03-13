'use client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from './supabase'

// ── AUTH ──────────────────────────────────────────────
export function useCurrentUser() {
  return useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return null
      const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      return { ...user, profile }
    },
  })
}

// ── DASHBOARD ─────────────────────────────────────────
export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const [{ data: orders }, { count: customers }] = await Promise.all([
        supabase.from('orders').select('total, payment_status'),
        supabase.from('customers').select('*', { count: 'exact', head: true }),
      ])
      const revenue = orders?.filter(o => o.payment_status === 'Paid').reduce((s, o) => s + Number(o.total), 0) ?? 0
      return { revenue, orders: orders?.length ?? 0, customers: customers ?? 0 }
    },
    staleTime: 5 * 60 * 1000,
  })
}

// ── PRODUCTS ─────────────────────────────────────────
export function useProducts(params?: { page?: number; search?: string; status?: string }) {
  const page = params?.page ?? 1
  const size = 10
  const from = (page - 1) * size
  return useQuery({
    queryKey: ['products', params],
    queryFn: async () => {
      let q = supabase.from('products').select('*, category:categories(name)', { count: 'exact' })
      if (params?.search) q = q.ilike('name', `%${params.search}%`)
      if (params?.status) q = q.eq('status', params.status)
      const { data, count } = await q.order('created_at', { ascending: false }).range(from, from + size - 1)
      return { data: data ?? [], count: count ?? 0 }
    },
  })
}

export function useCreateProduct() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (p: any) => {
      const { data, error } = await supabase.from('products').insert({ ...p, slug: p.name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now() }).select().single()
      if (error) throw error
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['products'] }),
  })
}

export function useDeleteProduct() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('products').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['products'] }),
  })
}

// ── CATEGORIES ───────────────────────────────────────
export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await supabase.from('categories').select('*').order('name')
      return data ?? []
    },
  })
}

export function useCreateCategory() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (c: any) => {
      const { data, error } = await supabase.from('categories').insert(c).select().single()
      if (error) throw error
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['categories'] }),
  })
}

export function useDeleteCategory() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('categories').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['categories'] }),
  })
}

// ── CUSTOMERS ────────────────────────────────────────
export function useCustomers(params?: { page?: number; search?: string }) {
  const page = params?.page ?? 1
  const size = 12
  const from = (page - 1) * size
  return useQuery({
    queryKey: ['customers', params],
    queryFn: async () => {
      let q = supabase.from('customers').select('*', { count: 'exact' })
      if (params?.search) q = q.or(`first_name.ilike.%${params.search}%,last_name.ilike.%${params.search}%,email.ilike.%${params.search}%`)
      const { data, count } = await q.order('created_at', { ascending: false }).range(from, from + size - 1)
      return { data: data ?? [], count: count ?? 0 }
    },
  })
}

export function useCreateCustomer() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (c: any) => {
      const { data, error } = await supabase.from('customers').insert(c).select().single()
      if (error) throw error
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['customers'] }),
  })
}

// ── ORDERS ───────────────────────────────────────────
export function useOrders(params?: { page?: number; search?: string; payment?: string; status?: string }) {
  const page = params?.page ?? 1
  const size = 14
  const from = (page - 1) * size
  return useQuery({
    queryKey: ['orders', params],
    queryFn: async () => {
      let q = supabase.from('orders').select('*, customer:customers(first_name,last_name)', { count: 'exact' })
      if (params?.search) q = q.ilike('order_number', `%${params.search}%`)
      if (params?.payment) q = q.eq('payment_status', params.payment)
      if (params?.status) q = q.eq('order_status', params.status)
      const { data, count } = await q.order('created_at', { ascending: false }).range(from, from + size - 1)
      return { data: data ?? [], count: count ?? 0 }
    },
  })
}

export function useUpdateOrder() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...o }: any) => {
      const { data, error } = await supabase.from('orders').update(o).eq('id', id).select().single()
      if (error) throw error
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['orders'] }),
  })
}

// ── COUPONS ──────────────────────────────────────────
export function useCoupons(params?: { page?: number; search?: string }) {
  const page = params?.page ?? 1
  const size = 10
  const from = (page - 1) * size
  return useQuery({
    queryKey: ['coupons', params],
    queryFn: async () => {
      let q = supabase.from('coupons').select('*', { count: 'exact' })
      if (params?.search) q = q.ilike('code', `%${params.search}%`)
      const { data, count } = await q.order('created_at', { ascending: false }).range(from, from + size - 1)
      return { data: data ?? [], count: count ?? 0 }
    },
  })
}

export function useCreateCoupon() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (c: any) => {
      const { data, error } = await supabase.from('coupons').insert(c).select().single()
      if (error) throw error
      return data
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['coupons'] }),
  })
}

export function useDeleteCoupon() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('coupons').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['coupons'] }),
  })
}

// ── CONVERSATIONS ────────────────────────────────────
export function useConversations() {
  return useQuery({
    queryKey: ['conversations'],
    queryFn: async () => {
      const { data } = await supabase
        .from('conversations')
        .select('*, customer:customers(first_name,last_name,avatar_url)')
        .order('last_message_at', { ascending: false })
      return data ?? []
    },
  })
}

export function useMessages(convId: string) {
  return useQuery({
    queryKey: ['messages', convId],
    queryFn: async () => {
      const { data } = await supabase.from('messages').select('*').eq('conversation_id', convId).order('created_at')
      return data ?? []
    },
    enabled: !!convId,
  })
}

export function useSendMessage() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ convId, content }: { convId: string; content: string }) => {
      const { data, error } = await supabase.from('messages').insert({ conversation_id: convId, sender_type: 'admin', content }).select().single()
      if (error) throw error
      await supabase.from('conversations').update({ last_message: content, last_message_at: new Date().toISOString() }).eq('id', convId)
      return data
    },
    onSuccess: (_, { convId }) => {
      qc.invalidateQueries({ queryKey: ['messages', convId] })
      qc.invalidateQueries({ queryKey: ['conversations'] })
    },
  })
}

// ── ANALYTICS ────────────────────────────────────────
export function useAnalytics() {
  return useQuery({
    queryKey: ['analytics'],
    queryFn: async () => {
      const { data } = await supabase.from('analytics_daily').select('*').order('date', { ascending: true }).limit(30)
      return data ?? []
    },
  })
}
