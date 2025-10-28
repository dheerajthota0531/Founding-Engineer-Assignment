import { NextRequest, NextResponse } from 'next/server'
import { Comment } from '@/types'

let mockComments: Comment[] = [
  {
    id: '1',
    content: 'Great explanation! This really helps understand the concept.',
    author: 'John Doe',
    createdAt: new Date('2024-01-15T10:30:00Z'),
    updatedAt: new Date('2024-01-15T10:30:00Z'),
    questionId: '1',
    votes: 5,
    level: 0
  },
  {
    id: '2',
    content: 'I have a follow-up question about server components...',
    author: 'Jane Smith',
    createdAt: new Date('2024-01-15T11:00:00Z'),
    updatedAt: new Date('2024-01-15T11:00:00Z'),
    questionId: '1',
    parentId: '1',
    votes: 2,
    level: 1
  },
  {
    id: '3',
    content: 'Thanks for the detailed response!',
    author: 'Mike Johnson',
    createdAt: new Date('2024-01-15T12:00:00Z'),
    updatedAt: new Date('2024-01-15T12:00:00Z'),
    questionId: '1',
    votes: 3,
    level: 0
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const questionId = searchParams.get('questionId')

    if (!questionId) {
      return NextResponse.json(
        { error: 'Question ID is required' },
        { status: 400 }
      )
    }

    const comments = mockComments.filter(c => c.questionId === questionId)

    return NextResponse.json(comments)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch comments' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { content, author, questionId, parentId, level } = body

    if (!content || !author || !questionId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const newComment: Comment = {
      id: Date.now().toString(),
      content,
      author,
      questionId,
      parentId,
      level: level || 0,
      votes: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    mockComments.push(newComment)

    return NextResponse.json(newComment, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create comment' },
      { status: 500 }
    )
  }
}
