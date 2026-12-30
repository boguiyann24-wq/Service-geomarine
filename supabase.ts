import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for the database
export type Project = {
  id: string
  title: string
  description: string
  category: string
  image_url: string | null
  objective: string | null
  methodology: string | null
  data_used: string | null
  softwares: string[] | null
  results: string | null
  status: 'draft' | 'published'
  created_at: string
  updated_at: string
}

export type Service = {
  id: string
  title: string
  description: string
  icon: string | null
  image_url: string | null
  is_active: boolean
  order_index: number
  created_at: string
}

export type ContactMessage = {
  id: string
  name: string
  email: string
  subject: string
  message: string
  status: 'new' | 'read' | 'archived'
  created_at: string
}

export type SiteContent = {
  id: string
  key: string
  value: string
  updated_at: string
}
