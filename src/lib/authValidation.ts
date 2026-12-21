export function validatePassword(password:string,confirmation:string){if(password.length<8)return 'password-too-short';if(password!==confirmation)return 'password-mismatch';return null}
export function normalizeEmail(email:string){return email.trim().toLowerCase()}
