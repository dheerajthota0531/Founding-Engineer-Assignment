import { NextRequest, NextResponse } from 'next/server'
import { Question } from '@/types'
import { mockQuestions } from '@/data/mock-questions'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')

    if (!query || query.length < 2) {
      return NextResponse.json([])
    }

    const searchTerm = query.toLowerCase()
    
    const results = mockQuestions
      .filter(question => 
        question.title.toLowerCase().includes(searchTerm) ||
        question.content.toLowerCase().includes(searchTerm) ||
        question.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
        question.category.toLowerCase().includes(searchTerm)
      )
      .map(question => ({
        id: question.id,
        title: question.title,
        content: question.content,
        category: question.category,
        relevanceScore: calculateRelevanceScore(question, searchTerm)
      }))
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, 10)

    return NextResponse.json(results)
  } catch (error) {
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}

function calculateRelevanceScore(question: Question, searchTerm: string): number {
  let score = 0
  
  if (question.title.toLowerCase().includes(searchTerm)) {
    score += 10
  }
  
  if (question.content.toLowerCase().includes(searchTerm)) {
    score += 5
  }
  
  if (question.tags.some(tag => tag.toLowerCase().includes(searchTerm))) {
    score += 8
  }
  
  if (question.category.toLowerCase().includes(searchTerm)) {
    score += 6
  }
  
  return score
}
