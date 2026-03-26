<template>
  <RouterView />
</template>

<script setup>
import { RouterView } from 'vue-router'
import { onMounted } from 'vue'
import { auth } from './firebase.js'
import { onAuthStateChanged } from 'firebase/auth'
import { useRouter } from 'vue-router'

const router = useRouter()

onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    if (user && router.currentRoute.value.meta.guest)         router.push('/dashboard')
    if (!user && router.currentRoute.value.meta.requiresAuth) router.push('/login')
  })
})
</script>
