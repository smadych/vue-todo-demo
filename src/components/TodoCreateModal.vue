<template>
  <v-dialog v-model="isOpen" max-width="500">
    <v-card>
      <v-card-title>Create Todo</v-card-title>
      <v-card-text>
        <v-form ref="refForm">
          <v-text-field
            v-model="userId"
            label="User ID"
            hide-spin-buttons
            :rules="userIdRules"
            required
          />
          <v-text-field
            v-model="title"
            label="Title"
            :rules="titleRules"
            required
          />
        </v-form>
      </v-card-text>

      <v-card-actions>
        <v-btn color="primary" :disabled="!isFormValid" @click="submit">Add</v-btn>
        <v-spacer />
        <v-btn text @click="close">Cancel</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { Todo } from '@/types/todo'

const props = defineProps<{ modelValue: boolean }>()
const emit = defineEmits<{
  (e: 'update:modelValue', val: boolean): void
  (e: 'createTodo', todo: Todo): void
}>()

const isOpen = ref<boolean>(props.modelValue)
const userId = ref<string>('')
const title = ref<string>('')

watch(() => props.modelValue, val => (isOpen.value = val))
watch(isOpen, val => emit('update:modelValue', val))

const refForm = ref<InstanceType<typeof Object> | null>(null)

const userIdRules = [
  (v: string) => !!v || 'User ID is required',
  (v: string) => /^\d+$/.test(v) || 'Only numbers are allowed'
]

const titleRules = [
  (v: string) => !!v || 'Title is required'
]

const isFormValid = computed(() => {
  return (
    userIdRules.every(rule => rule(userId.value) === true) &&
    titleRules.every(rule => rule(title.value) === true)
  )
})

const submit = () => {
  if (!isFormValid.value) return
  const newTodo: Todo = {
    userId: Number(userId.value),
    id: Date.now(),
    title: title.value,
    completed: false
  }

  emit('createTodo', newTodo)
  close()
}

const close = () => {
  isOpen.value = false
  userId.value = ''
  title.value = ''
}
</script>
