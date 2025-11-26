import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'

// Query Keys
export const queryKeys = {
  users: ['users'] as const,
}

// Hook to fetch user list
export const useUsers = () => {
  return useQuery({
    queryKey: queryKeys.users,
    queryFn: api.getUsers,
    staleTime: 60 * 1000 * 60 * 12,
    gcTime: 60 * 1000 * 60 * 24,
  })
}