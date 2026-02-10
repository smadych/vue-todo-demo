<template>
  <v-row class="mb-4" align="center" dense>
    <v-col cols="12" sm="4">
      <v-select
        v-model="localStatus"
        :items="statusOptions"
        label="Status"
        dense
      />
    </v-col>

    <v-col cols="12" sm="4">
      <v-select
        v-model="localUserId"
        :items="userOptions"
        label="User ID"
        dense
      />
    </v-col>

    <v-col cols="12" sm="4">
      <v-text-field
        v-model="localSearch"
        label="Search title"
        dense
      />
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { Todo } from '@/types/todo'

const props = defineProps<{
  todos: Todo[],
  status: 'all' | 'completed' | 'uncompleted' | 'favorites',
  userId: number | 'all',
  search: string,
}>()

const emit = defineEmits<{
  (e: 'update:status', value: 'all' | 'completed' | 'uncompleted' | 'favorites'): void
  (e: 'update:userId', value: number | 'all'): void
  (e: 'update:search', value: string): void
}>()

const localStatus = ref<'all' | 'completed' | 'uncompleted' | 'favorites'>(props.status)
const localUserId = ref<number | 'all'>(props.userId)
const localSearch = ref<string>(props.search)

const statusOptions = [
  { title: 'All', value: 'all' },
  { title: 'Completed', value: 'completed' },
  { title: 'Uncompleted', value: 'uncompleted' },
  { title: 'Favorites', value: 'favorites' },
]

const userOptions = computed(() => {
  const ids = Array.from(new Set(props.todos.map(t => t.userId)))
  ids.sort((a, b) => a - b)
  return ['all', ...ids]
})

watch(localStatus, val => emit('update:status', val))
watch(localUserId, val => emit('update:userId', val))
watch(localSearch, val => emit('update:search', val))
</script>
