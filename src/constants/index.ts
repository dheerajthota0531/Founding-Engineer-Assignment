export const APP_CONFIG = {
  name: 'AI Chat Assistant',
  description: 'Intelligent chat interface with nested comments',
  version: '1.0.0'
} as const

export const API_ENDPOINTS = {
  questions: '/api/questions',
  comments: '/api/comments',
  search: '/api/search'
} as const

export const SEARCH_CONFIG = {
  debounceMs: 300,
  minQueryLength: 2,
  maxResults: 10,
  placeholderApiUrl: 'https://jsonplaceholder.typicode.com/posts'
} as const

export const COMMENT_CONFIG = {
  maxDepth: 4,
  maxLength: 1000,
  sortOptions: ['newest', 'oldest', 'mostVoted'] as const
} as const

export const CHAT_CONFIG = {
  maxMessages: 50,
  messageDelay: 1000,
  typingDelay: 500
} as const

export const STORAGE_KEYS = {
  userVotes: 'ai-chat-user-votes',
  chatHistory: 'ai-chat-history',
  searchHistory: 'ai-chat-search-history'
} as const

export const UI_CONFIG = {
  animationDuration: 200,
  scrollOffset: 100,
  stickyHeaderOffset: 60
} as const
