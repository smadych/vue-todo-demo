<template>
  <div>
    <div
      v-for="(todo, index) in paginatedTodos"
      :key="todo.id"
    >
      <v-card
        class="todo-card pa-3"
        outlined
      >
        <div class="d-flex justify-space-between align-center">
          <div>
            <div class="todo-title">
              {{ todo.title }}
            </div>
            <div class="todo-subtitle">
              User ID: {{ todo.userId }} |
              Status: {{ todo.completed ? 'Completed' : 'Uncompleted' }}
            </div>
          </div>

          <v-btn
            icon
            :color="isFavorite(todo.id) ? 'red' : 'grey'"
            @click="toggleFavorite(todo.id)"
          >
            <v-icon>
              {{ isFavorite(todo.id) ? 'mdi-heart' : 'mdi-heart-outline' }}
            </v-icon>
          </v-btn>
        </div>
      </v-card>

      <v-divider
        v-if="index < paginatedTodos.length - 1"
        class="my-3"
      />
    </div>

    <v-pagination
      v-model="currentPage"
      :length="totalPages"
      class="mt-6"
      color="primary"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Todo } from '@/types/todo'
import { useFavorites } from '@/composables/useFavorites'

const { isFavorite, toggleFavorite } = useFavorites()


const props = defineProps<{
  todos: Todo[]
}>()

const currentPage = ref<number>(1)
const perPage = 10

watch(
  () => props.todos,
  () => {
    currentPage.value = 1
  }
)

const totalPages = computed(() =>
  Math.ceil(props.todos.length / perPage)
)

const paginatedTodos = computed(() => {
  const start = (currentPage.value - 1) * perPage
  const end = start + perPage
  return props.todos.slice(start, end)
})
</script>

<style scoped>
.todo-subtitle {
  font-size: 13px;
  opacity: 0.7;
  margin-top: 4px;
}
</style>
