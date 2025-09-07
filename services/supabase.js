import { createClient } from '@supabase/supabase-js'

// ESTOS DATOS LOS OBTIENES DE TU PROYECTO EN SUPABASE
const supabaseUrl = 'https://hygnxwxhnmxaycfdjbog.supabase.co'
const supabaseKey = 'sbsb_secret_70NVwVbhGFPIJRHRoPqDHQ_CbntJx3R'

export const supabase = createClient(supabaseUrl, supabaseKey)