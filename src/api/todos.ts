import type { Todo } from '@/types/todo'

export const getTodos = async (): Promise<Todo[]> => {
  const response = await fetch(`${import.meta.env.VITE_BASE_URL}/todos`)
  if (!response.ok) throw new Error('Failed to fetch todos')
  return response.json()
}
