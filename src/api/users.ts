import type { User } from '@/types/user'

export const getUsers = async (): Promise<User[]> => {
  const response = await fetch(`${import.meta.env.VITE_BASE_URL}/users`)

  if (!response.ok) {
    throw new Error('Failed to fetch users')
  }

  return response.json()
}
