<template>
  <v-app>
    <v-main class="auth-layout">
      <router-view />
    </v-main>
  </v-app>
</template>

<style scoped>
.auth-layout {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
</style>
