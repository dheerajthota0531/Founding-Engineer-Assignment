
import { useState, useEffect, useCallback } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Comment, Question, SearchResult, VoteAction } from '@/types'
import { STORAGE_KEYS, SEARCH_CONFIG } from '@/constants'
import { debounce } from '@/lib/utils'

export function useSearch() {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const { data: results, isLoading, error } = useQuery({
    queryKey: ['search', query],
    queryFn: async (): Promise<SearchResult[]> => {
      if (query.length < SEARCH_CONFIG.minQueryLength) return []
      
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
      if (!response.ok) throw new Error('Search failed')
      return response.json()
    },
    enabled: query.length >= SEARCH_CONFIG.minQueryLength,
    staleTime: 2 * 60 * 1000, // 2 minutes
  })

  const debouncedSetQuery = useCallback(
    debounce((value: string) => setQuery(value), SEARCH_CONFIG.debounceMs),
    []
  )

  const handleSearch = useCallback((value: string) => {
    debouncedSetQuery(value)
    setIsOpen(value.length > 0)
  }, [debouncedSetQuery])

  const closeSearch = useCallback(() => {
    setIsOpen(false)
    setQuery('')
  }, [])

  return {
    query,
    results: results || [],
    isLoading,
    error,
    isOpen,
    handleSearch,
    closeSearch,
  }
}

export function useComments(questionId: string) {
  const queryClient = useQueryClient()

  const { data: comments, isLoading } = useQuery({
    queryKey: ['comments', questionId],
    queryFn: async (): Promise<Comment[]> => {
      const response = await fetch(`/api/comments?questionId=${questionId}`)
      if (!response.ok) throw new Error('Failed to fetch comments')
      return response.json()
    },
  })

  const addCommentMutation = useMutation({
    mutationFn: async (comment: Omit<Comment, 'id' | 'createdAt' | 'updatedAt' | 'votes'>) => {
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(comment),
      })
      if (!response.ok) throw new Error('Failed to add comment')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', questionId] })
    },
  })

  const updateCommentMutation = useMutation({
    mutationFn: async ({ id, content }: { id: string; content: string }) => {
      const response = await fetch(`/api/comments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      })
      if (!response.ok) throw new Error('Failed to update comment')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', questionId] })
    },
  })

  const deleteCommentMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/comments/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete comment')
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', questionId] })
    },
  })

  const voteMutation = useMutation({
    mutationFn: async (voteAction: VoteAction) => {
      const response = await fetch('/api/comments/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(voteAction),
      })
      if (!response.ok) throw new Error('Failed to vote')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', questionId] })
    },
  })

  return {
    comments: comments || [],
    isLoading,
    addComment: addCommentMutation.mutate,
    updateComment: updateCommentMutation.mutate,
    deleteComment: deleteCommentMutation.mutate,
    voteComment: voteMutation.mutate,
    isAdding: addCommentMutation.isPending,
    isUpdating: updateCommentMutation.isPending,
    isDeleting: deleteCommentMutation.isPending,
    isVoting: voteMutation.isPending,
  }
}

export function useChat() {
  const [messages, setMessages] = useState<Comment[]>([])

  const addMessage = useCallback((message: Comment) => {
    setMessages(prev => [...prev, message])
  }, [])

  const clearMessages = useCallback(() => {
    setMessages([])
  }, [])

  return {
    messages,
    addMessage,
    clearMessages,
  }
}

export function useUserVotes() {
  const [userVotes, setUserVotes] = useState<Record<string, 'up' | 'down'>>(() => {
    if (typeof window === 'undefined') return {}
    const stored = localStorage.getItem(STORAGE_KEYS.userVotes)
    return stored ? JSON.parse(stored) : {}
  })

  const updateVote = useCallback((commentId: string, vote: 'up' | 'down' | null) => {
    setUserVotes(prev => {
      const newVotes = { ...prev }
      if (vote === null) {
        delete newVotes[commentId]
      } else {
        newVotes[commentId] = vote
      }
      localStorage.setItem(STORAGE_KEYS.userVotes, JSON.stringify(newVotes))
      return newVotes
    })
  }, [])

  const getUserVote = useCallback((commentId: string) => {
    return userVotes[commentId] || null
  }, [userVotes])

  return {
    userVotes,
    updateVote,
    getUserVote,
  }
}
