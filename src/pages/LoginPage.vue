<template>
  <v-card width="400" class="ma-4">
    <v-card-title>Login</v-card-title>

    <v-card-text>
      <v-form>
        <v-text-field
          v-model="username"
          label="Username"
          :rules="usernameRules"
          required
        />

        <v-text-field
          v-model="phone"
          label="Phone number"
          :rules="phoneRules"
          required
        />

        <v-alert
          v-if="authStore.error"
          type="error"
          variant="tonal"
          class="mb-4"
        >
          {{ authStore.error }}
        </v-alert>
      </v-form>
    </v-card-text>

    <v-card-actions>
      <v-btn
        block
        color="primary"
        :disabled="!isFormValid || authStore.isLoading"
        @click="submit"
      >
        {{ authStore.isLoading ? 'Loading...' : 'Login' }}
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const username = ref<string>('')
const phone = ref<string>('')

const usernameRules = [
  (v: string) => !!v || 'Username is required',
  (v: string) => /^[a-zA-Z]+$/.test(v) || 'Only letters allowed'
]

const phoneRules = [
  (v: string) => !!v || 'Phone number is required',
  (v: string) => /^[0-9+\-() ]+$/.test(v) || 'Invalid phone number'
]

const isFormValid = computed(() => {
  return (
    usernameRules.every(rule => rule(username.value) === true) &&
    phoneRules.every(rule => rule(phone.value) === true)
  )
})

const submit = async () => {
  if (!isFormValid.value) return

  await authStore.login(username.value, phone.value)

  if (authStore.isAuthenticated) {
    router.push('/')
  }
}
</script>
