'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MessageSquare, Plus, ChevronDown, ChevronUp } from 'lucide-react'
import { Comment } from '@/types'
import { CommentItem } from './comment-item'
import { useComments, useUserVotes } from '@/hooks'

interface CommentsSectionProps {
  questionId: string
}

export function CommentsSection({ questionId }: CommentsSectionProps) {
  const [newComment, setNewComment] = useState('')
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'mostVoted'>('newest')
  const [isExpanded, setIsExpanded] = useState(true)
  
  const { comments, addComment, isLoading } = useComments(questionId)
  const { getUserVote } = useUserVotes()

  const handleAddComment = () => {
    if (!newComment.trim()) return

    addComment({
      content: newComment,
      author: 'Anonymous User',
      questionId,
      level: 0
    })

    setNewComment('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAddComment()
    }
  }

  const sortedComments = [...comments].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      case 'mostVoted':
        return b.votes - a.votes
      default:
        return 0
    }
  })

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Comments ({comments.length})
          </CardTitle>
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-sm border rounded px-2 py-1"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="mostVoted">Most Voted</option>
            </select>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent className="space-y-4">
          <div className="space-y-4">
            {isLoading ? (
              <div className="text-center text-muted-foreground py-4">
                Loading comments...
              </div>
            ) : sortedComments.length > 0 ? (
              sortedComments
                .filter(comment => !comment.parentId) // Only show top-level comments
                .map((comment) => (
                  <CommentItem
                    key={comment.id}
                    comment={comment}
                    allComments={comments}
                    getUserVote={getUserVote}
                  />
                ))
            ) : (
              <div className="text-center text-muted-foreground py-4">
                No comments yet. Be the first to comment!
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  )
}