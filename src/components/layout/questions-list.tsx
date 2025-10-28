import { Question } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockQuestions } from '@/data/mock-questions'

export function QuestionsList() {
  const displayQuestions = mockQuestions.slice(0, 50)
  
  return (
    <div className="space-y-4">
      {displayQuestions.map((question) => (
        <Card key={question.id} className="cursor-pointer hover:shadow-md transition-shadow" data-question-id={question.id}>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg line-clamp-2">{question.title}</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {question.category}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {new Date(question.createdAt).toLocaleDateString()}
              </span>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-sm text-muted-foreground line-clamp-3">
              {question.content}
            </p>
            <div className="flex flex-wrap gap-1 mt-3">
              {question.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {question.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{question.tags.length - 3}
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
