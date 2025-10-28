'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Search, Menu, X } from 'lucide-react'

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      const questionElements = document.querySelectorAll('[data-question-id]')
      let current = null

      questionElements.forEach((element) => {
        const rect = element.getBoundingClientRect()
        if (rect.top <= 100 && rect.bottom >= 100) {
          current = element.getAttribute('data-question-id')
        }
      })

      setCurrentQuestion(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">AI</span>
            </div>
            <span className="text-xl font-bold">Chat Assistant</span>
            {currentQuestion && (
              <div className="hidden md:flex items-center ml-4 px-3 py-1 bg-muted rounded-full">
                <span className="text-sm text-muted-foreground">
                  Currently viewing: Question {currentQuestion}
                </span>
              </div>
            )}
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Questions
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Comments
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Search
            </a>
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t py-4">
            <nav className="flex flex-col space-y-4">
              <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
                Questions
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
                Comments
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
                Search
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
