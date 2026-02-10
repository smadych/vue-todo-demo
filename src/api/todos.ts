import type { Todo } from '@/types/todo'

export const getTodos = async (): Promise<Todo[]> => {
  const response = await fetch(`${import.meta.env.VITE_BASE_URL}/todos`)
  if (!response.ok) throw new Error('Failed to fetch todos')
  return response.json()
}

export const createTodo = async (todo: Omit<Todo, 'id'>): Promise<Todo> => {
  const res = await fetch(`${import.meta.env.VITE_BASE_URL}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(todo),
  })

  return await res.json()
}