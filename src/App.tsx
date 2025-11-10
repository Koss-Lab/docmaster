import { useState, useCallback } from 'react'
import Editor from './components/Editor'
import CommandBar from './components/CommandBar'
import FloatingToolbar from './components/FloatingToolbar'
import ResearchPanel from './components/ResearchPanel'
import DocumentPanel from './components/DocumentPanel'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'

function App() {
  const [content, setContent] = useState<string>('')
  const [isCommandBarOpen, setIsCommandBarOpen] = useState(false)
  const [isResearchPanelOpen, setIsResearchPanelOpen] = useState(false)
  const [selectedText, setSelectedText] = useState<string>('')
  const [showFloatingToolbar, setShowFloatingToolbar] = useState(false)
  const [toolbarPosition, setToolbarPosition] = useState({ top: 0, left: 0 })

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onCommandK: () => setIsCommandBarOpen(true),
    onResearch: () => setIsResearchPanelOpen(!isResearchPanelOpen),
  })

  const handleTextSelection = useCallback((text: string, position: { top: number; left: number }) => {
    if (text.length > 0) {
      setSelectedText(text)
      setToolbarPosition(position)
      setShowFloatingToolbar(true)
    } else {
      setShowFloatingToolbar(false)
    }
  }, [])

  const handleContentChange = useCallback((newContent: string) => {
    setContent(newContent)
  }, [])

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold text-gray-900">DocFlow</h1>
          <span className="text-sm text-gray-500">Press ⌘K for commands</span>
        </div>
        <button
          onClick={() => setIsResearchPanelOpen(!isResearchPanelOpen)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          title="Toggle Document Panel"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor Area */}
        <div className="flex-1 overflow-auto">
          <Editor
            content={content}
            onChange={handleContentChange}
            onTextSelection={handleTextSelection}
          />
        </div>

        {/* Document Intelligence Panel */}
        <DocumentPanel
          content={content}
          isOpen={isResearchPanelOpen}
        />
      </div>

      {/* Command Bar */}
      <CommandBar
        isOpen={isCommandBarOpen}
        onClose={() => setIsCommandBarOpen(false)}
        selectedText={selectedText}
      />

      {/* Floating Toolbar */}
      {showFloatingToolbar && (
        <FloatingToolbar
          position={toolbarPosition}
          selectedText={selectedText}
          onClose={() => setShowFloatingToolbar(false)}
        />
      )}

      {/* Research Panel */}
      <ResearchPanel
        isOpen={isResearchPanelOpen}
        onClose={() => setIsResearchPanelOpen(false)}
      />
    </div>
  )
}

export default App
