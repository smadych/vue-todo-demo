<template>
  <div>
    <UserInfo :user="authStore.currentUser" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import type { Todo } from '@/types/todo'
import { getTodos } from '@/api/todos'
import UserInfo from '@/components/dashboard/UserInfo.vue'

const authStore = useAuthStore()

const todos = ref<Todo[]>([])

onMounted(async () => {
  todos.value = await getTodos()
})
</script>

<style scoped></style>
