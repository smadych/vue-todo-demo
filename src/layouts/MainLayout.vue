<template>
  <v-app>
    <v-app-bar app>
      <div>User info</div>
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

const router = useRouter()

const logout = () => {
  router.push('/login')
}
</script>
