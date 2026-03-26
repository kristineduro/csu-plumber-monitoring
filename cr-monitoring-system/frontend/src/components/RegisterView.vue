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
        <i class="bi bi-person-plus me-2"></i>
        {{ step === 1 ? 'Create Account' : 'Verify Your Email' }}
      </h5>

      <div v-if="error"      class="alert-csu error mb-3">  <i class="bi bi-exclamation-circle-fill"></i> {{ error }} </div>
      <div v-if="successMsg" class="alert-csu success mb-3"><i class="bi bi-check-circle-fill"></i> {{ successMsg }} </div>
      <div v-if="infoMsg"    class="alert-csu success mb-3"><i class="bi bi-info-circle-fill"></i> {{ infoMsg }} </div>

      <!-- Step 1: Form -->
      <template v-if="step === 1">
        <div class="mb-3">
          <label class="form-label-csu">Full Name</label>
          <input v-model="form.name" class="form-control-csu" placeholder="Juan dela Cruz" />
        </div>
        <div class="mb-3">
          <label class="form-label-csu">Email Address</label>
          <input v-model="form.email" type="email" class="form-control-csu" placeholder="you@gmail.com" />
        </div>
        <div class="mb-3">
          <label class="form-label-csu">Role</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px;">
            <button type="button" @click="form.role='admin'"
              :style="form.role==='admin'
                ? 'background:#003300;color:#f9dc07;border:2px solid #003300;'
                : 'background:#f8fdf8;color:#374151;border:2px solid #e5e7eb;'"
              style="padding:14px 10px;border-radius:10px;cursor:pointer;font-family:'Poppins',sans-serif;font-weight:700;font-size:13px;transition:all 0.15s;display:flex;flex-direction:column;align-items:center;gap:6px;">
              <i class="bi bi-shield-check" style="font-size:22px;"></i>
              Admin
            </button>
            <button type="button" @click="form.role='user'"
              :style="form.role==='user'
                ? 'background:#1d4ed8;color:#fff;border:2px solid #1d4ed8;'
                : 'background:#eff6ff;color:#374151;border:2px solid #e5e7eb;'"
              style="padding:14px 10px;border-radius:10px;cursor:pointer;font-family:'Poppins',sans-serif;font-weight:700;font-size:13px;transition:all 0.15s;display:flex;flex-direction:column;align-items:center;gap:6px;">
              <i class="bi bi-person" style="font-size:22px;"></i>
              User
            </button>
          </div>
        </div>
        <div class="mb-3">
          <label class="form-label-csu">Password</label>
          <div style="position:relative;">
            <input v-model="form.password" :type="showPw ? 'text' : 'password'" class="form-control-csu" placeholder="Minimum 6 characters" style="padding-right:40px;" />
            <button type="button" @click="showPw=!showPw" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:#9ca3af;cursor:pointer;font-size:16px;">
              <i :class="showPw ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
            </button>
          </div>
        </div>
        <div class="mb-4">
          <label class="form-label-csu">Confirm Password</label>
          <input v-model="form.confirm" type="password" class="form-control-csu" placeholder="Repeat password"
                 @keydown.enter="handleRegister" />
        </div>
        <button class="btn-csu" style="width:100%;justify-content:center;" :disabled="loading" @click="handleRegister">
          <i class="bi bi-person-check"></i>
          {{ loading ? 'Creating account…' : 'CREATE ACCOUNT' }}
        </button>
      </template>

      <!-- Step 2: Email Verification -->
      <template v-if="step === 2">
        <div style="text-align:center;padding:10px 0 20px;">
          <i class="bi bi-envelope-check-fill" style="font-size:52px;color:#003300;display:block;margin-bottom:14px;"></i>
          <p style="font-size:14px;color:#444;line-height:1.7;margin-bottom:6px;">
            A verification link was sent to<br />
            <strong style="color:#003300;">{{ form.email }}</strong>
          </p>
          <div style="margin-bottom:18px;">
            <span class="role-badge" :class="form.role">
              <i :class="form.role==='admin' ? 'bi bi-shield-check' : 'bi bi-person'"></i>
              {{ form.role === 'admin' ? 'Admin' : 'User' }} account
            </span>
          </div>
          <p style="font-size:13px;color:#6b7280;margin-bottom:20px;">
            Open your email inbox and click the link to activate your account.<br/>
            Then return here and click the button below.
          </p>
          <button class="btn-csu" style="width:100%;justify-content:center;margin-bottom:10px;"
                  :disabled="loading" @click="checkVerified">
            <i class="bi bi-check2-circle"></i>
            {{ loading ? 'Checking…' : 'I have verified — Continue' }}
          </button>
          <button class="btn-csu" style="width:100%;justify-content:center;background:#f3f4f6;color:#374151;border:1px solid #e5e7eb;margin-bottom:8px;"
                  :disabled="resendCooldown > 0" @click="resendEmail">
            <i class="bi bi-arrow-clockwise"></i>
            {{ resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend verification email' }}
          </button>
          <button class="btn-csu danger" style="width:100%;justify-content:center;" @click="cancelAndDelete">
            <i class="bi bi-trash"></i> Cancel — Delete this account
          </button>
        </div>
      </template>

      <hr class="auth-divider" />
      <p style="text-align:center;font-size:13px;color:#555;margin:0;">
        Already have an account?
        <RouterLink to="/login" style="color:#003300;font-weight:700;text-decoration:none;">Sign in →</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { registerUser, auth, logoutUser } from '../firebase.js'
import { sendEmailVerification, reload, deleteUser } from 'firebase/auth'

const router = useRouter()
const step   = ref(1)
const error  = ref('')
const successMsg = ref('')
const infoMsg    = ref('')
const loading    = ref(false)
const showPw     = ref(false)
const resendCooldown = ref(0)
let cooldownTimer = null

const form = reactive({ name: '', email: '', password: '', confirm: '', role: 'user' })

async function handleRegister() {
  error.value = ''
  if (!form.name || !form.email || !form.password || !form.confirm)
    return (error.value = 'All fields are required.')
  if (form.password !== form.confirm)
    return (error.value = 'Passwords do not match.')
  if (form.password.length < 6)
    return (error.value = 'Password must be at least 6 characters.')

  loading.value = true
  try {
    await registerUser(form.name, form.email.trim(), form.password, form.role)
    // Sign out immediately — they must verify email before logging in
    await logoutUser()
    successMsg.value = 'Account created! Check your email to verify.'
    step.value = 2
    startCooldown()
  } catch (e) {
    error.value = friendlyError(e.code)
  }
  loading.value = false
}

async function checkVerified() {
  loading.value = true
  error.value = ''
  // We signed out after registration, so direct to login page
  // They verify via email link, then log in normally
  successMsg.value = 'Once you click the link in your email, go to Sign In.'
  setTimeout(() => router.push('/login'), 2000)
  loading.value = false
}

async function cancelAndDelete() {
  try {
    if (auth.currentUser) await deleteUser(auth.currentUser)
    router.push('/register')
    step.value = 1
    successMsg.value = ''
    error.value = ''
    Object.assign(form, { name: '', email: '', password: '', confirm: '', role: 'user' })
  } catch (e) {
    error.value = 'Could not delete account. Please try again.'
  }
}

async function resendEmail() {
  try {
    await sendEmailVerification(auth.currentUser)
    infoMsg.value = 'Verification email resent!'
    startCooldown()
  } catch {
    error.value = 'Could not resend. Please wait a moment.'
  }
}

function startCooldown() {
  resendCooldown.value = 60
  cooldownTimer = setInterval(() => {
    if (--resendCooldown.value <= 0) clearInterval(cooldownTimer)
  }, 1000)
}

onUnmounted(() => clearInterval(cooldownTimer))

function friendlyError(code) {
  const map = {
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/invalid-email':        'Invalid email address.',
    'auth/weak-password':        'Password is too weak.',
  }
  return map[code] || 'Registration failed. Please try again.'
}
</script>