<template>
  <v-app>
    <v-app-bar app class="ps-3">
      <h3>{{ authStore.currentUser?.name }} ({{ authStore.currentUser?.username }})</h3>
      <v-spacer />
      <v-btn variant="text" @click="logout">
        Logout
      </v-btn>
    </v-app-bar>

    <v-main>
      <v-container>
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const logout = () => {
  authStore.logout()
  router.push({ name: 'login' })
}
</script>
