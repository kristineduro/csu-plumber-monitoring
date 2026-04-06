<template>
  <div class="auth-page">
    <div class="auth-card">

      <div class="auth-logo-row">
        <img src="/logo.png" alt="CSU Logo" onerror="this.style.display='none'" />
        <div class="auth-logo-text">
          <div style="font-family:'Poppins',sans-serif;font-size:9px;font-weight:700;color:#009900;text-transform:uppercase;letter-spacing:1.2px;margin-bottom:3px;">Caraga State University — GSO</div>
          <div style="font-family:'Poppins',sans-serif;font-size:16px;font-weight:800;color:#003300;line-height:1.2;">Plumber Monitoring<br>System</div>
        </div>
      </div>

      <hr class="auth-divider" />

      <h5 style="font-size:15px;font-weight:700;margin-bottom:18px;color:#003300;font-family:'Poppins',sans-serif;">
        <i class="bi bi-box-arrow-in-right me-2"></i>Sign In
      </h5>

      <div v-if="error" class="alert-csu error mb-3">
        <i class="bi bi-exclamation-circle-fill"></i> {{ error }}
      </div>
      <div v-if="successMsg" class="alert-csu success mb-3">
        <i class="bi bi-check-circle-fill"></i> {{ successMsg }}
      </div>

      <div class="mb-3">
        <label class="form-label-csu">Email Address</label>
        <input v-model="email" type="email" class="form-control-csu" placeholder="you@gmail.com"
               @keydown.enter="handleLogin" />
      </div>

      <div class="mb-4">
        <label class="form-label-csu">Password</label>
        <div style="position:relative;">
          <input v-model="password" :type="showPw ? 'text' : 'password'" class="form-control-csu"
                 placeholder="••••••••" style="padding-right:40px;" @keydown.enter="handleLogin" />
          <button type="button" @click="showPw=!showPw"
                  style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:#9ca3af;cursor:pointer;font-size:16px;">
            <i :class="showPw ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
          </button>
        </div>
      </div>

      <button class="btn-csu" style="width:100%;justify-content:center;" :disabled="loading" @click="handleLogin">
        <i class="bi bi-box-arrow-in-right"></i>
        {{ loading ? 'Signing in…' : 'SIGN IN' }}
      </button>

      <hr class="auth-divider" />

      <!-- Role selector -->
      <div style="margin-bottom:18px;">
        <div style="font-size:11px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.7px;margin-bottom:10px;">Sign in as</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <button @click="selectedRole='admin'"
            :style="selectedRole==='admin'
              ? 'background:#003300;color:#f9dc07;border:2px solid #003300;'
              : 'background:#f8fdf8;color:#374151;border:2px solid #e5e7eb;'"
            style="padding:14px 10px;border-radius:10px;cursor:pointer;font-family:'Poppins',sans-serif;font-weight:700;font-size:13px;transition:all 0.15s;display:flex;flex-direction:column;align-items:center;gap:6px;">
            <i class="bi bi-shield-check" style="font-size:22px;"></i>
            Admin
          </button>
          <button @click="selectedRole='user'"
            :style="selectedRole==='user'
              ? 'background:#1d4ed8;color:#fff;border:2px solid #1d4ed8;'
              : 'background:#eff6ff;color:#374151;border:2px solid #e5e7eb;'"
            style="padding:14px 10px;border-radius:10px;cursor:pointer;font-family:'Poppins',sans-serif;font-weight:700;font-size:13px;transition:all 0.15s;display:flex;flex-direction:column;align-items:center;gap:6px;">
            <i class="bi bi-person" style="font-size:22px;"></i>
            User
          </button>
        </div>
      </div>

      <p style="text-align:center;font-size:13px;color:#555;margin:0;">
        No account yet?
        <RouterLink to="/register" style="color:#003300;font-weight:700;text-decoration:none;">
          Create one here →
        </RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { loginUser, auth, getUserRole } from '../firebase.js'
import { reload } from 'firebase/auth'

const router   = useRouter()
const email    = ref('') 
const password = ref('')
const error    = ref('')
const successMsg = ref('')
const loading  = ref(false)
const showPw     = ref(false)
const selectedRole = ref('user')

async function handleLogin() {
  error.value = ''
  successMsg.value = ''
  if (!email.value || !password.value) return (error.value = 'Please fill in all fields.')
  loading.value = true
  try {
    const user = await loginUser(email.value.trim(), password.value)

    // Check email verification
    await reload(user)
    if (!user.emailVerified) {
      error.value = 'Please verify your email first. Check your inbox for the verification link.'
      loading.value = false
      return
    }

    // Load role and show it
    const role = await getUserRole(user.uid)
    if (role !== selectedRole.value) {
      error.value = `This account is registered as "${role}". Please select the correct role above.`
      loading.value = false
      return
    }
    successMsg.value = `Welcome! Signed in as ${role === 'admin' ? '🛡 Admin' : '👤 User'}. Redirecting…`
    setTimeout(() => router.push('/dashboard'), 1200)
  } catch (e) {
    error.value = friendlyError(e.code)
  }
  loading.value = false
}

function friendlyError(code) {
  const map = {
    'auth/user-not-found':    'No account found with this email.',
    'auth/wrong-password':    'Incorrect password.',
    'auth/invalid-email':     'Invalid email address.',
    'auth/too-many-requests': 'Too many attempts. Try again later.',
    'auth/invalid-credential':'Invalid email or password.',
  }
  return map[code] || 'Login failed. Please try again.'
}
</script>