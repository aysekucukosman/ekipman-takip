import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase ortam değişkenleri eksik. .env dosyasını .env.example baz alarak oluşturun.'
  )
}

const REMEMBER_SESSION_KEY = 'auth_remember_me'
export const REMEMBERED_EMAIL_KEY = 'auth_remembered_email'

// "Beni Hatırla" işaretliyse oturum localStorage'da tutulur (tarayıcı kapatılıp
// açılsa da kalır); işaretli değilse sessionStorage'da tutulur (sekme/pencere
// kapanınca silinir). Bu bayrak signIn çağrısından önce setRememberMe ile yazılır.
export function setRememberMe(remember) {
  if (remember) {
    window.localStorage.setItem(REMEMBER_SESSION_KEY, 'true')
  } else {
    window.localStorage.removeItem(REMEMBER_SESSION_KEY)
  }
}

const authStorage = {
  getItem: (key) => window.localStorage.getItem(key) ?? window.sessionStorage.getItem(key),
  setItem: (key, value) => {
    const remember = window.localStorage.getItem(REMEMBER_SESSION_KEY) === 'true'
    const target = remember ? window.localStorage : window.sessionStorage
    const other = remember ? window.sessionStorage : window.localStorage
    target.setItem(key, value)
    other.removeItem(key)
  },
  removeItem: (key) => {
    window.localStorage.removeItem(key)
    window.sessionStorage.removeItem(key)
  },
}

// Henüz .env ayarlanmadıysa geçerli görünümlü bir placeholder URL kullanılır,
// böylece istemci oluşturulurken hata fırlatılmaz; gerçek istekler .env girilene kadar başarısız olur.
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      storage: authStorage,
    },
  }
)
