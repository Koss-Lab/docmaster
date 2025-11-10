import { useState } from 'react'
import { improveText } from '../services/claudeApi'

interface FloatingToolbarProps {
  position: { top: number; left: number }
  selectedText: string
  onClose: () => void
}

const FloatingToolbar = ({ position, selectedText, onClose }: FloatingToolbarProps) => {
  const [isProcessing, setIsProcessing] = useState(false)
  const [suggestion, setSuggestion] = useState<string | null>(null)

  const handleAction = async (action: string) => {
    setIsProcessing(true)

    let instruction = ''
    switch (action) {
      case 'improve':
        instruction = 'Improve this text to make it clearer and more impactful:'
        break
      case 'shorten':
        instruction = 'Make this text shorter and more concise:'
        break
      case 'expand':
        instruction = 'Expand this text with more detail and context:'
        break
      case 'professional':
        instruction = 'Rewrite this in a professional, formal tone:'
        break
      default:
        instruction = 'Improve this text:'
    }

    try {
      const result = await improveText(selectedText, instruction)
      setSuggestion(result)
      // Copy to clipboard
      navigator.clipboard.writeText(result).catch(console.error)
    } catch (error) {
      console.error('Error processing text:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleAccept = () => {
    // In a full implementation, this would replace the selected text in the editor
    // For now, the suggestion is already in the clipboard
    onClose()
  }

  const handleReject = () => {
    setSuggestion(null)
    onClose()
  }

  return (
    <div
      className="fixed z-40"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
        transform: 'translateX(-50%)',
      }}
    >
      <div className="bg-white rounded-lg shadow-xl border border-gray-200 fade-in">
        {!suggestion ? (
          <div className="flex items-center gap-1 p-1">
            <button
              onClick={() => handleAction('improve')}
              disabled={isProcessing}
              className="px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded transition-colors disabled:opacity-50"
              title="Improve text"
            >
              ✨ Improve
            </button>
            <button
              onClick={() => handleAction('shorten')}
              disabled={isProcessing}
              className="px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded transition-colors disabled:opacity-50"
              title="Make shorter"
            >
              📉 Shorten
            </button>
            <button
              onClick={() => handleAction('expand')}
              disabled={isProcessing}
              className="px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded transition-colors disabled:opacity-50"
              title="Add more detail"
            >
              📈 Expand
            </button>
            <button
              onClick={() => handleAction('professional')}
              disabled={isProcessing}
              className="px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded transition-colors disabled:opacity-50"
              title="Professional tone"
            >
              💼 Professional
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
              title="Close"
            >
              ✕
            </button>
          </div>
        ) : (
          <div className="max-w-md p-4">
            <div className="text-sm text-gray-700 mb-3 max-h-48 overflow-auto whitespace-pre-wrap">
              {suggestion}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAccept}
                className="px-3 py-1.5 text-sm bg-primary-500 text-white rounded hover:bg-primary-600 transition-colors"
              >
                Accept (Tab)
              </button>
              <button
                onClick={handleReject}
                className="px-3 py-1.5 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
              >
                Reject (Esc)
              </button>
            </div>
          </div>
        )}

        {isProcessing && (
          <div className="absolute inset-0 bg-white/90 rounded-lg flex items-center justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-500"></div>
          </div>
        )}
      </div>
    </div>
  )
}

export default FloatingToolbar
