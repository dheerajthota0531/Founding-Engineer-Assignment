import { Suspense } from 'react'
import { ChatInterface } from '@/components/chat/chat-interface'
import { SearchBar } from '@/components/search/search-bar'
import { QuestionsList } from '@/components/layout/questions-list'
import { Header } from '@/components/layout/header'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <aside className="lg:col-span-1">
            <div className="sticky top-8">
              <h2 className="text-2xl font-bold mb-6">Questions</h2>
              <Suspense fallback={<div className="animate-pulse bg-muted h-64 rounded-lg" />}>
                <QuestionsList />
              </Suspense>
            </div>
          </aside>

          <div className="lg:col-span-2">
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-4">AI Chat Assistant</h1>
              <p className="text-muted-foreground mb-6">
                Ask questions and get intelligent responses with nested comment discussions.
              </p>
              
              <div className="mb-6">
                <SearchBar />
              </div>
            </div>

            <Suspense fallback={<div className="animate-pulse bg-muted h-96 rounded-lg" />}>
              <ChatInterface />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  )
}
