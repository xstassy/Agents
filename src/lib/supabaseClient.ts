import { createClient, type SupabaseClient } from '@supabase/supabase-js';
export const supabaseUrl=(import.meta.env.VITE_SUPABASE_URL as string|undefined)?.trim()??'';
export const supabasePublishableKey=(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string|undefined)?.trim()??'';
export const hasSupabaseConfig=(url?:string,key?:string)=>Boolean(url?.trim()&&key?.trim());
export const supabaseConfigured=hasSupabaseConfig(supabaseUrl,supabasePublishableKey);
export const supabase:SupabaseClient|null=supabaseConfigured?createClient(supabaseUrl,supabasePublishableKey,{auth:{flowType:'pkce',autoRefreshToken:true,persistSession:true,detectSessionInUrl:true,storageKey:'abilka-supabase-auth'}}):null;
export function authRedirect(path='callback'){const base=(import.meta.env.BASE_URL||'/').replace(/\/$/,'/');return `${window.location.origin}${base}#/auth/${path}`;}
