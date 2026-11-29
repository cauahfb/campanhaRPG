/**
 * Configuração pública do Domínios Urbanos (Supabase).
 *
 * A URL do projeto e a chave *publicável* (anon) são públicas por definição: vão
 * para o navegador e a segurança real fica nas políticas RLS do banco. Nunca
 * coloque a chave `service_role` aqui nem em variáveis PUBLIC_*.
 *
 * Defina no .env do site (ou nas variáveis de build do host):
 *   PUBLIC_SUPABASE_URL=https://<projeto>.supabase.co
 *   PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
 * Os nomes VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY do projeto original também funcionam.
 */
const env = import.meta.env;

export const DOMINIOS_URBANOS_SUPABASE = {
  url:
    env.PUBLIC_SUPABASE_URL ??
    env.VITE_SUPABASE_URL ??
    "https://ozyanvgfcalikogixgju.supabase.co",
  anonKey:
    env.PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    env.PUBLIC_SUPABASE_ANON_KEY ??
    env.VITE_SUPABASE_PUBLISHABLE_KEY ??
    env.VITE_SUPABASE_ANON_KEY ??
    "sb_publishable_B001R58euIqjOgSgS_TaNQ_tzgIRZ-F",
} as const;
