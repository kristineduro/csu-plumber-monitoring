import { createRouter, createWebHistory } from 'vue-router'
import { auth } from './firebase.js'
import LoginView from './components/LoginView.vue'
import RegisterView from './components/RegisterView.vue'
import DashboardView from './components/DashboardView.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginView, meta: { guest: true } },
  { path: '/register', component: RegisterView, meta: { guest: true } },
  { path: '/dashboard', component: DashboardView, meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, _from, next) => {
  const user = auth.currentUser

  if (to.meta.requiresAuth) {
    if (!user) return next('/login')
    if (!user.emailVerified) return next('/login')
    return next()
  }

  if (to.meta.guest && user && user.emailVerified) {
    return next('/dashboard')
  }

  next()
})

export default router