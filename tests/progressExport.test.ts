// @vitest-environment jsdom
import {describe,it,expect} from 'vitest';
import {createProgressExport} from '../src/lib/progressExport';
describe('progress export privacy',()=>{it('exports local learning data only and never auth storage',()=>{localStorage.clear();localStorage.setItem('abilka-supabase-auth','secret-session');localStorage.setItem('abilka-session-history-v1','history');const result=createProgressExport(localStorage,{attempts:[]},'2026-01-01T00:00:00.000Z');expect(JSON.stringify(result)).toContain('history');expect(JSON.stringify(result)).not.toContain('secret-session');expect(result).not.toHaveProperty('auth');expect(result).not.toHaveProperty('session');expect(result).not.toHaveProperty('access_token')})});
