<template>
  <v-card class="mb-4" v-if="user">
    <v-card-title>{{ user.name }} ({{ user.username }})</v-card-title>
    <v-card-text>
      <div>Email: {{ user.email }}</div>
      <div>Phone: {{ user.phone }}</div>
      <div>Company: {{ user.company.name }}</div>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import type { User } from '@/types/user'

defineProps<{ user: User | null }>()
</script>
