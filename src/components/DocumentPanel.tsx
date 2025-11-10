import { useState, useEffect } from 'react'
import { analyzeDocument, generateOutline, generateSummary } from '../services/claudeApi'

interface DocumentPanelProps {
  content: string
  isOpen: boolean
}

const DocumentPanel = ({ content, isOpen }: DocumentPanelProps) => {
  const [activeTab, setActiveTab] = useState<'outline' | 'summary' | 'qa'>('outline')
  const [outline, setOutline] = useState<string | null>(null)
  const [summary, setSummary] = useState<string | null>(null)
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const wordCount = content ? content.split(/\s+/).filter(Boolean).length : 0
  const readingTime = Math.ceil(wordCount / 200) // Average reading speed: 200 words/minute

  useEffect(() => {
    if (isOpen && content && activeTab === 'outline' && !outline) {
      loadOutline()
    }
  }, [isOpen, content, activeTab]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (isOpen && content && activeTab === 'summary' && !summary) {
      loadSummary()
    }
  }, [isOpen, content, activeTab]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadOutline = async () => {
    if (!content || content.length < 50) return

    setIsLoading(true)
    try {
      const result = await generateOutline(content)
      setOutline(result)
    } catch (error) {
      console.error('Failed to generate outline:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const loadSummary = async () => {
    if (!content || content.length < 50) return

    setIsLoading(true)
    try {
      const result = await generateSummary(content)
      setSummary(result)
    } catch (error) {
      console.error('Failed to generate summary:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!question.trim() || !content) return

    setIsLoading(true)
    setAnswer(null)

    try {
      const result = await analyzeDocument(content, question)
      setAnswer(result)
    } catch (error) {
      console.error('Failed to analyze document:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="w-96 border-l border-gray-200 bg-white flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 px-4 py-3">
        <h2 className="text-lg font-semibold text-gray-900">Document Intelligence</h2>
      </div>

      {/* Stats */}
      <div className="border-b border-gray-200 px-4 py-3 bg-gray-50">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-500">Words</div>
            <div className="text-lg font-semibold text-gray-900">{wordCount}</div>
          </div>
          <div>
            <div className="text-gray-500">Reading time</div>
            <div className="text-lg font-semibold text-gray-900">{readingTime} min</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 px-4 flex gap-1">
        <button
          onClick={() => setActiveTab('outline')}
          className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
            activeTab === 'outline'
              ? 'border-primary-500 text-primary-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Outline
        </button>
        <button
          onClick={() => setActiveTab('summary')}
          className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
            activeTab === 'summary'
              ? 'border-primary-500 text-primary-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Summary
        </button>
        <button
          onClick={() => setActiveTab('qa')}
          className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
            activeTab === 'qa'
              ? 'border-primary-500 text-primary-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          Q&A
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {!content || content.length < 50 ? (
          <div className="text-center py-12 text-gray-500">
            <p>Start writing to see document intelligence</p>
          </div>
        ) : (
          <>
            {activeTab === 'outline' && (
              <div className="prose prose-sm max-w-none">
                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                  </div>
                ) : outline ? (
                  <div className="text-sm text-gray-700 whitespace-pre-wrap">{outline}</div>
                ) : (
                  <button
                    onClick={loadOutline}
                    className="w-full px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                  >
                    Generate Outline
                  </button>
                )}
              </div>
            )}

            {activeTab === 'summary' && (
              <div className="prose prose-sm max-w-none">
                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                  </div>
                ) : summary ? (
                  <div className="text-sm text-gray-700 whitespace-pre-wrap">{summary}</div>
                ) : (
                  <button
                    onClick={loadSummary}
                    className="w-full px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                  >
                    Generate Summary
                  </button>
                )}
              </div>
            )}

            {activeTab === 'qa' && (
              <div>
                <form onSubmit={handleAskQuestion} className="mb-4">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask about this document..."
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-2"
                    disabled={isLoading}
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !question.trim()}
                    className="w-full px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 text-sm"
                  >
                    {isLoading ? 'Analyzing...' : 'Ask'}
                  </button>
                </form>

                {/* Quick Questions */}
                <div className="mb-4 space-y-2">
                  <button
                    onClick={() => setQuestion('What are the main arguments?')}
                    className="w-full text-left px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    What are the main arguments?
                  </button>
                  <button
                    onClick={() => setQuestion('What data am I missing?')}
                    className="w-full text-left px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    What data am I missing?
                  </button>
                  <button
                    onClick={() => setQuestion('Suggest improvements')}
                    className="w-full text-left px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    Suggest improvements
                  </button>
                </div>

                {answer && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-sm text-gray-700 whitespace-pre-wrap">{answer}</div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default DocumentPanel
