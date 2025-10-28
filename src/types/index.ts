
export interface Question {
  id: string
  title: string
  content: string
  category: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface ChatMessage {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  questionId?: string
}

export interface Comment {
  id: string
  content: string
  author: string
  createdAt: Date
  updatedAt: Date
  parentId?: string
  questionId: string
  votes: number
  userVote?: 'up' | 'down' | null
  replies?: Comment[]
  level: number
}

export interface SearchResult {
  id: string
  title: string
  content: string
  category: string
  relevanceScore: number
}

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export interface VoteAction {
  commentId: string
  action: 'up' | 'down' | 'remove'
}

export interface SearchFilters {
  category?: string
  tags?: string[]
  sortBy?: 'relevance' | 'newest' | 'oldest'
}

export interface CommentSortOptions {
  sortBy: 'newest' | 'oldest' | 'mostVoted'
  ascending: boolean
}
