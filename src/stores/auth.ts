import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getUsers } from '@/api/users'
import type { User } from '@/types/user'

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref<User | null>(null)
  const isLoading = ref<boolean>(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => currentUser.value !== null)

  const login = async (username: string, phone: string) => {
    isLoading.value = true
    error.value = null

    try {
      const users = await getUsers()
      const matchedUser = users.find(user => {
        return (
          user.username === username &&
          user.phone === phone
        )
      })

      if (!matchedUser) {
        throw new Error('Login error')
      }

      currentUser.value = matchedUser
    } catch (e) {
      error.value = 'Login error'
      currentUser.value = null
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    currentUser.value = null
    error.value = null
  }

  return {
    currentUser,
    isLoading,
    error,
    isAuthenticated,
    login,
    logout
  }
},
{
  persist: true
}
)
