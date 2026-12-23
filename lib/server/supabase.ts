import 'server-only'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { requireEnv } from './env'

let client: SupabaseClient | undefined

// Uses the secret key, which bypasses row-level security: never import from client code.
export function getSupabaseAdmin() {
  client ??= createClient(
    requireEnv('NEXT_PUBLIC_SUPABASE_URL'),
    requireEnv('SUPABASE_SECRET_KEY'),
    { auth: { persistSession: false, autoRefreshToken: false } }
  )
  return client
}
