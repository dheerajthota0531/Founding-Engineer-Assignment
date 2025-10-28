import { NextRequest, NextResponse } from 'next/server'
import { Question } from '@/types'
import { mockQuestions } from '@/data/mock-questions'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')

    let filteredQuestions = mockQuestions

    if (category) {
      filteredQuestions = mockQuestions.filter(q => 
        q.category.toLowerCase() === category.toLowerCase()
      )
    }

    const paginatedQuestions = filteredQuestions.slice(offset, offset + limit)

    return NextResponse.json({
      data: paginatedQuestions,
      total: filteredQuestions.length,
      page: Math.floor(offset / limit) + 1,
      limit,
      hasMore: offset + limit < filteredQuestions.length
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch questions' },
      { status: 500 }
    )
  }
}
