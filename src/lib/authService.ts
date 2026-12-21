import type {AuthChangeEvent,EmailOtpType,Session,User} from '@supabase/supabase-js';
import {supabase,authRedirect} from './supabaseClient';
export type Profile={id:string;display_name:string|null;language:'ru'|'en';theme:'light'|'dark';created_at:string;updated_at:string};
export type AuthResult={session:Session|null;user:User|null;message?:string};
function client(){if(!supabase)throw new Error('AUTH_NOT_CONFIGURED');return supabase}
export async function currentSession(){const {data,error}=await client().auth.getSession();if(error)throw error;return data.session}
export function observeAuth(callback:(event:AuthChangeEvent,session:Session|null)=>void){const {data:{subscription}}=client().auth.onAuthStateChange(callback);return()=>subscription.unsubscribe()}
export async function signUp(email:string,password:string,displayName:string){const {data,error}=await client().auth.signUp({email,password,options:{data:{display_name:displayName||null},emailRedirectTo:authRedirect('callback')}});if(error)throw error;return{session:data.session,user:data.user}}
export async function signIn(email:string,password:string){const {data,error}=await client().auth.signInWithPassword({email,password});if(error)throw error;return{session:data.session,user:data.user}}
export async function signOut(){const {error}=await client().auth.signOut({scope:'local'});if(error)throw error}
export async function resendConfirmation(email:string){const {error}=await client().auth.resend({type:'signup',email,options:{emailRedirectTo:authRedirect('callback')}});if(error)throw error}
export async function sendPasswordReset(email:string){const {error}=await client().auth.resetPasswordForEmail(email,{redirectTo:authRedirect('reset-password')});if(error)throw error}
export async function verifyEmailLink(tokenHash:string,type:EmailOtpType){const {data,error}=await client().auth.verifyOtp({token_hash:tokenHash,type});if(error)throw error;return data}
export async function updatePassword(password:string){const {data,error}=await client().auth.updateUser({password});if(error)throw error;return data.user}
export async function loadOrCreateProfile(user:User){const api=client();const {data,error}=await api.from('profiles').upsert({id:user.id,display_name:typeof user.user_metadata?.display_name==='string'?user.user_metadata.display_name:null},{onConflict:'id'}).select('id,display_name,language,theme,created_at,updated_at').single();if(error)throw error;return data as Profile}
export async function updateProfile(userId:string,changes:Pick<Profile,'display_name'|'language'|'theme'>){const {data,error}=await client().from('profiles').update(changes).eq('id',userId).select('id,display_name,language,theme,created_at,updated_at').single();if(error)throw error;return data as Profile}
