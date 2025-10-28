'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  ThumbsUp, 
  ThumbsDown, 
  Reply, 
  Edit, 
  Trash2, 
  MoreHorizontal,
  Check,
  X
} from 'lucide-react'
import { Comment } from '@/types'
import { formatDate } from '@/lib/utils'
import { useComments } from '@/hooks'

interface CommentItemProps {
  comment: Comment
  allComments: Comment[]
  getUserVote: (commentId: string) => 'up' | 'down' | null
}

export function CommentItem({ comment, allComments, getUserVote }: CommentItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(comment.content)
  const [isReplying, setIsReplying] = useState(false)
  const [replyContent, setReplyContent] = useState('')
  const [showReplies, setShowReplies] = useState(true)

  const { updateComment, deleteComment, voteComment, addComment } = useComments(comment.questionId)

  const replies = allComments.filter(c => c.parentId === comment.id)

  const handleEdit = () => {
    setIsEditing(true)
    setEditContent(comment.content)
  }

  const handleSaveEdit = () => {
    updateComment({ id: comment.id, content: editContent })
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditContent(comment.content)
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this comment?')) {
      deleteComment(comment.id)
    }
  }

  const handleVote = (action: 'up' | 'down') => {
    const currentVote = getUserVote(comment.id)
    let voteAction: 'up' | 'down' | 'remove'
    
    if (currentVote === action) {
      voteAction = 'remove'
    } else {
      voteAction = action
    }

    voteComment({ commentId: comment.id, action: voteAction })
  }

  const handleReply = () => {
    if (!replyContent.trim()) return

    addComment({
      content: replyContent,
      author: 'Anonymous User',
      questionId: comment.questionId,
      parentId: comment.id,
      level: comment.level + 1
    })

    setReplyContent('')
    setIsReplying(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (isEditing) {
        handleSaveEdit()
      } else if (isReplying) {
        handleReply()
      }
    }
  }

  const currentVote = getUserVote(comment.id)

  return (
    <div className={`${comment.level > 0 ? 'ml-6' : ''}`}>
      <Card className={`${comment.level > 0 ? 'border-l-2 border-primary/20' : ''}`}>
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="font-medium text-sm">{comment.author}</span>
              <span className="text-xs text-muted-foreground">
                {formatDate(comment.createdAt)}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {isEditing ? (
            <div className="space-y-2">
              <Input
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                onKeyPress={handleKeyPress}
                className="text-sm"
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={handleSaveEdit}>
                  <Check className="h-3 w-3" />
                </Button>
                <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-sm mb-3">{comment.content}</p>
          )}

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2"
                onClick={() => setIsReplying(!isReplying)}
              >
                <Reply className="h-3 w-3" />
                <span className="ml-1 text-xs">Reply</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2"
                onClick={handleEdit}
              >
                <Edit className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-destructive"
                onClick={handleDelete}
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {isReplying && (
            <div className="mt-3 space-y-2">
              <Input
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Write a reply..."
                className="text-sm"
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={handleReply}>
                  Reply
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setIsReplying(false)
                    setReplyContent('')
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {replies.length > 0 && (
        <div className="mt-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs text-muted-foreground mb-2"
            onClick={() => setShowReplies(!showReplies)}
          >
            {showReplies ? 'Hide' : 'Show'} {replies.length} {replies.length === 1 ? 'reply' : 'replies'}
          </Button>
          
          {showReplies && (
            <div className="space-y-2">
              {replies.map((reply) => (
                <CommentItem
                  key={reply.id}
                  comment={reply}
                  allComments={allComments}
                  getUserVote={getUserVote}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
