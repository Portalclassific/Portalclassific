
import { createClient } from 'https://esm.sh/@supabase/supabase-js@^2.48.1';

const supabaseUrl = 'https://jeadjayposugbolxbwbk.supabase.co';
// Nota: A chave fornecida pelo usuário (sb_publishable_...) parece ser de outro serviço (Stripe/Clerk).
// Para o Supabase, normalmente usa-se a anon_key (começa com eyJ...). 
// Mantendo a solicitada conforme instrução, mas recomenda-se verificar no painel do Supabase.
const supabaseAnonKey = 'sb_publishable_OqNZqYOsGONSY00ysbuSag_uEPyQY-g';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
