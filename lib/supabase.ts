'use client'

import { createClient } from '@supabase/supabase-js'
import { BACKEND_URL } from './backend'

// No key ships in the bundle: the Mockiosa gateway swaps this placeholder for the public anon key
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'mockiosa-public'

export const supabase = createClient(BACKEND_URL, SUPABASE_ANON_KEY, {
	auth: {
		persistSession: true,
		autoRefreshToken: true,
		detectSessionInUrl: true,
	},
})
