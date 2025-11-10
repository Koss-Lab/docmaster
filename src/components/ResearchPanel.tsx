import { useState } from 'react'
import { researchQuery } from '../services/claudeApi'

interface ResearchPanelProps {
  isOpen: boolean
  onClose: () => void
}

const ResearchPanel = ({ isOpen, onClose }: ResearchPanelProps) => {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!query.trim()) return

    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await researchQuery(query)
      setResult(response)
    } catch (err) {
      setError('Failed to research. Please try again.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleInsert = () => {
    if (result) {
      // Copy to clipboard for manual insertion
      navigator.clipboard.writeText(result).catch(console.error)
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-end justify-center z-50 fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-2xl shadow-2xl w-full max-w-4xl h-2/3 flex flex-col slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Research Mode</h2>
            <p className="text-sm text-gray-500 mt-1">
              Ask questions and get AI-powered research results
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Search Form */}
        <div className="p-6 border-b border-gray-200">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What's the average CAC for B2B SaaS companies?"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Researching...' : 'Research'}
            </button>
          </form>

          {/* Quick Queries */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setQuery('What are the key trends in AI for 2024?')}
              className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              AI trends 2024
            </button>
            <button
              type="button"
              onClick={() => setQuery('What is the market size for SaaS products?')}
              className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              SaaS market size
            </button>
            <button
              type="button"
              onClick={() => setQuery('Best practices for document collaboration')}
              className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Document collaboration
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-auto p-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
              <span className="ml-3 text-gray-600">Researching your query...</span>
            </div>
          )}

          {result && (
            <div className="prose prose-gray max-w-none">
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                  {result}
                </div>
                <div className="mt-6 pt-4 border-t border-gray-300">
                  <button
                    onClick={handleInsert}
                    className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                  >
                    Insert into document (copied to clipboard)
                  </button>
                </div>
              </div>
            </div>
          )}

          {!isLoading && !result && !error && (
            <div className="text-center py-12 text-gray-500">
              <svg
                className="w-16 h-16 mx-auto mb-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <p className="text-lg">Enter a query to start researching</p>
              <p className="text-sm mt-2">
                Press ⌘⇧R to toggle this panel
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ResearchPanel
