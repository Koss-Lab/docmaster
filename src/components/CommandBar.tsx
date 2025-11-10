import { useState, useEffect, useRef } from 'react'
import { executeChatCommand } from '../services/claudeApi'

interface CommandBarProps {
  isOpen: boolean
  onClose: () => void
  selectedText: string
}

const CommandBar = ({ isOpen, onClose, selectedText }: CommandBarProps) => {
  const [command, setCommand] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
      setCommand('')
      setResult(null)
      setError(null)
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      window.addEventListener('keydown', handleEscape)
      return () => window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!command.trim()) return

    if (!selectedText) {
      setError('Please select some text first')
      return
    }

    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await executeChatCommand(selectedText, command)
      setResult(response)

      // Auto-copy to clipboard for easy pasting
      navigator.clipboard.writeText(response).catch(console.error)
    } catch (err) {
      setError('Failed to process command. Please try again.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAccept = () => {
    if (result) {
      // This would integrate with the editor to replace selected text
      // For now, the result is in clipboard
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-start justify-center pt-32 z-50 fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">AI Command</h2>
          {selectedText && (
            <p className="text-sm text-gray-500 mt-1">
              Selected: {selectedText.substring(0, 60)}
              {selectedText.length > 60 ? '...' : ''}
            </p>
          )}
        </div>

        {/* Command Input */}
        <form onSubmit={handleSubmit} className="p-6">
          <input
            ref={inputRef}
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            placeholder='Try "Make this more concise" or "Add bullet points"'
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            disabled={isLoading}
          />

          {error && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Quick Commands */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCommand('Make this more concise')}
              className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Make concise
            </button>
            <button
              type="button"
              onClick={() => setCommand('Expand this with more detail')}
              className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Expand
            </button>
            <button
              type="button"
              onClick={() => setCommand('Rewrite in professional tone')}
              className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Professional tone
            </button>
            <button
              type="button"
              onClick={() => setCommand('Add bullet points summarizing this')}
              className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Bullet points
            </button>
          </div>
        </form>

        {/* Result */}
        {(isLoading || result) && (
          <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 max-h-96 overflow-auto">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                <span className="ml-3 text-gray-600">Processing...</span>
              </div>
            ) : result ? (
              <div>
                <div className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                  {result}
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={handleAccept}
                    className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                  >
                    Accept (copied to clipboard)
                  </button>
                  <button
                    onClick={() => setResult(null)}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Try again
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        )}

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-3 flex items-center justify-between text-sm text-gray-500">
          <span>Press Esc to close</span>
          <span>Enter to submit</span>
        </div>
      </div>
    </div>
  )
}

export default CommandBar
