// API type definitions
export interface User {
  id: number
  name: string
  username: string
  email: string
  address: {
    street: string
    suite: string
    city: string
    zipcode: string
    geo: {
      lat: string
      lng: string
    }
  }
  phone: string
  website: string
  company: {
    name: string
    catchPhrase: string
    bs: string
  }
}

export interface Post {
  userId: number
  id: number
  title: string
  body: string
}

// API base URL
const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

// API functions
export const api = {
  // Fetch user list
  getUsers: async (): Promise<User[]> => {
    const response = await fetch(`${API_BASE_URL}/users`)
    if (!response.ok) {
      throw new Error('사용자 목록을 가져오는데 실패했습니다.')
    }
    return response.json()
  },

  // Fetch a specific user
  getUser: async (id: number): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`)
    if (!response.ok) {
      throw new Error('사용자 정보를 가져오는데 실패했습니다.')
    }
    return response.json()
  },

  // Fetch post list
  getPosts: async (): Promise<Post[]> => {
    const response = await fetch(`${API_BASE_URL}/posts`)
    if (!response.ok) {
      throw new Error('게시글 목록을 가져오는데 실패했습니다.')
    }
    return response.json()
  },

  // Fetch posts by a specific user
  getUserPosts: async (userId: number): Promise<Post[]> => {
    const response = await fetch(`${API_BASE_URL}/posts?userId=${userId}`)
    if (!response.ok) {
      throw new Error('사용자 게시글을 가져오는데 실패했습니다.')
    }
    return response.json()
  }
}
