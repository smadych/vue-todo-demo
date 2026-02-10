import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

export const useFavorites = () => {
  const authStore = useAuthStore()
  const favorites = ref<number[]>([])

  const loadFavorites = () => {
    if (!authStore.currentUser) return
    const stored = localStorage.getItem(`favorites_${authStore.currentUser.id}`)
    favorites.value = stored ? JSON.parse(stored) : []
  }

  const toggleFavorite = (id: number) => {
    if (!authStore.currentUser) return

    if (favorites.value.includes(id)) {
      favorites.value = favorites.value.filter(f => f !== id)
    } else {
      favorites.value.push(id)
    }

    localStorage.setItem(
      `favorites_${authStore.currentUser.id}`,
      JSON.stringify(favorites.value)
    )
  }

  const isFavorite = (id: number): boolean => {
    return favorites.value.includes(id)
  }

  onMounted(() => loadFavorites())

  return { favorites, isFavorite, toggleFavorite, loadFavorites }
}
