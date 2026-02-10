<template>
  <div class="d-flex flex-column">
    <v-container class="mt-4 d-flex justify-center">
      <v-btn color="primary" size="large" class="mb-4" @click="isCreateModalOpen = true">
        Create Todo
      </v-btn>
    </v-container>

    <v-container max-width="800px">
      <TodoFilters
        :todos="todos"
        v-model:status="statusFilter"
        v-model:userId="userIdFilter"
        v-model:search="searchTerm"
      />

      <TodoCreateModal
        v-model="isCreateModalOpen"
        @createTodo="handleCreateTodo"
      />

      <TodoList :todos="filteredTodos" />
    </v-container>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { useAuthStore } from '@/stores/auth'
import type { Todo } from '@/types/todo'
import TodoList from '@/components/TodoList.vue'
import TodoFilters from '@/components/TodoFilters.vue'
import TodoCreateModal from '@/components/TodoCreateModal.vue'
import { getTodos, createTodo } from '@/api/todos'
import { useFavorites } from '@/composables/useFavorites'

const { favorites, loadFavorites } = useFavorites()
const authStore = useAuthStore()

const todos = ref<Todo[]>([])
const statusFilter = ref<'all' | 'completed' | 'uncompleted' | 'favorites'>('all')
const userIdFilter = ref<number | 'all'>('all')
const searchTerm = ref<string>('')
const isCreateModalOpen = ref<boolean>(false)

onMounted(async () => {
  if (authStore.currentUser) {
    todos.value = await getTodos()
  }
})

const filteredTodos = computed(() => {
  return todos.value.filter(todo => {
    if (statusFilter.value === 'completed' && !todo.completed) return false
    if (statusFilter.value === 'favorites' && !favorites.value.includes(todo.id)) return false
    if (statusFilter.value === 'uncompleted' && todo.completed) return false
    if (userIdFilter.value !== 'all' && todo.userId !== userIdFilter.value) return false
    if (searchTerm.value && !todo.title.toLowerCase().includes(searchTerm.value.toLowerCase())) return false
    return true
  })
})

const handleCreateTodo = (newTodo: Todo) => {
  createTodo(newTodo).then(() => {
    todos.value.unshift(newTodo)
  })
}

watch(statusFilter, (newStatusFilter) => {
  if (newStatusFilter === 'favorites') {
    loadFavorites()
  }
})
</script>
