import { useQuery,  useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'

// Query Keys
export const queryKeys = {
  users: ['users'] as const,
  user: (id: number) => ['users', id] as const,
  posts: ['posts'] as const,
  userPosts: (userId: number) => ['posts', 'user', userId] as const,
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

// Hook to fetch a specific user
export const useUser = (id: number) => {
  return useQuery({
    queryKey: queryKeys.user(id),
    queryFn: () => api.getUser(id),
    enabled: !!id, // Execute only when id exists
  })
}

// Hook to fetch post list
export const usePosts = () => {
  return useQuery({
    queryKey: queryKeys.posts,
    queryFn: api.getPosts,
    staleTime: 60 * 1000 * 60 * 12,
    gcTime: 60 * 1000 * 60 * 24,
  })
}

// Hook to fetch posts by a specific user
export const useUserPosts = (userId: number) => {
  return useQuery({
    queryKey: queryKeys.userPosts(userId),
    queryFn: () => api.getUserPosts(userId),
    enabled: !!userId, // Execute only when userId exists
  })
}

// Hook for cache invalidation
export const useInvalidateQueries = () => {
  const queryClient = useQueryClient()

  return {
    invalidateUsers: () => queryClient.invalidateQueries({ queryKey: queryKeys.users }),
    invalidatePosts: () => queryClient.invalidateQueries({ queryKey: queryKeys.posts }),
    invalidateUser: (id: number) => queryClient.invalidateQueries({ queryKey: queryKeys.user(id) }),
    invalidateUserPosts: (userId: number) => queryClient.invalidateQueries({ queryKey: queryKeys.userPosts(userId) }),
  }
}
