import { useEffect, useCallback } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import Link from '@tiptap/extension-link'
import { debounce } from '../utils/debounce'

interface EditorProps {
  content: string
  onChange: (content: string) => void
  onTextSelection: (text: string, position: { top: number; left: number }) => void
}

const Editor = ({ content, onChange, onTextSelection }: EditorProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Placeholder.configure({
        placeholder: 'Start writing... Press Cmd+K for AI commands',
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-primary-500 hover:underline cursor-pointer',
        },
      }),
    ],
    content: content || '',
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-4xl mx-auto focus:outline-none',
      },
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML()
      onChange(html)
      debouncedSave(html)
    },
    onSelectionUpdate: ({ editor }) => {
      const { from, to } = editor.state.selection
      const text = editor.state.doc.textBetween(from, to, ' ')

      if (text.length > 0) {
        const { view } = editor
        const start = view.coordsAtPos(from)
        const end = view.coordsAtPos(to)

        const position = {
          top: start.top - 60,
          left: (start.left + end.right) / 2,
        }

        onTextSelection(text, position)
      } else {
        onTextSelection('', { top: 0, left: 0 })
      }
    },
  })

  // Auto-save to localStorage
  const debouncedSave = useCallback(
    debounce((content: string) => {
      try {
        localStorage.setItem('docflow-content', content)
        localStorage.setItem('docflow-last-saved', new Date().toISOString())
      } catch (error) {
        console.error('Failed to save to localStorage:', error)
      }
    }, 2000),
    []
  )

  // Load content from localStorage on mount
  useEffect(() => {
    try {
      const savedContent = localStorage.getItem('docflow-content')
      if (savedContent && !content && editor) {
        editor.commands.setContent(savedContent)
        onChange(savedContent)
      }
    } catch (error) {
      console.error('Failed to load from localStorage:', error)
    }
  }, [editor]) // eslint-disable-line react-hooks/exhaustive-deps

  // Toolbar actions
  const toggleBold = () => editor?.chain().focus().toggleBold().run()
  const toggleItalic = () => editor?.chain().focus().toggleItalic().run()
  const toggleHeading = (level: 1 | 2 | 3) =>
    editor?.chain().focus().toggleHeading({ level }).run()
  const toggleBulletList = () => editor?.chain().focus().toggleBulletList().run()
  const toggleOrderedList = () => editor?.chain().focus().toggleOrderedList().run()

  if (!editor) {
    return null
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Formatting Toolbar */}
      <div className="border-b border-gray-200 px-6 py-2 flex items-center gap-1 bg-gray-50/50">
        <button
          onClick={toggleBold}
          className={`p-2 rounded hover:bg-gray-200 transition-colors ${
            editor.isActive('bold') ? 'bg-gray-200 text-gray-900' : 'text-gray-600'
          }`}
          title="Bold (⌘B)"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M12.5 4a4 4 0 0 1 0 8h-1a4 4 0 0 1 0 8H5V4h7.5zM7 6v4h4.5a2 2 0 1 0 0-4H7zm0 6v4h4.5a2 2 0 1 0 0-4H7z"/>
          </svg>
        </button>

        <button
          onClick={toggleItalic}
          className={`p-2 rounded hover:bg-gray-200 transition-colors ${
            editor.isActive('italic') ? 'bg-gray-200 text-gray-900' : 'text-gray-600'
          }`}
          title="Italic (⌘I)"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M12 4v2h-2l-2 8h2v2H4v-2h2l2-8H6V4h6z"/>
          </svg>
        </button>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <button
          onClick={() => toggleHeading(1)}
          className={`px-3 py-2 rounded hover:bg-gray-200 transition-colors font-semibold ${
            editor.isActive('heading', { level: 1 }) ? 'bg-gray-200 text-gray-900' : 'text-gray-600'
          }`}
          title="Heading 1"
        >
          H1
        </button>

        <button
          onClick={() => toggleHeading(2)}
          className={`px-3 py-2 rounded hover:bg-gray-200 transition-colors font-semibold ${
            editor.isActive('heading', { level: 2 }) ? 'bg-gray-200 text-gray-900' : 'text-gray-600'
          }`}
          title="Heading 2"
        >
          H2
        </button>

        <button
          onClick={() => toggleHeading(3)}
          className={`px-3 py-2 rounded hover:bg-gray-200 transition-colors font-semibold ${
            editor.isActive('heading', { level: 3 }) ? 'bg-gray-200 text-gray-900' : 'text-gray-600'
          }`}
          title="Heading 3"
        >
          H3
        </button>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <button
          onClick={toggleBulletList}
          className={`p-2 rounded hover:bg-gray-200 transition-colors ${
            editor.isActive('bulletList') ? 'bg-gray-200 text-gray-900' : 'text-gray-600'
          }`}
          title="Bullet List"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm0 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm0 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm4-7h10v2H7V8zm0 4h10v2H7v-2z"/>
          </svg>
        </button>

        <button
          onClick={toggleOrderedList}
          className={`p-2 rounded hover:bg-gray-200 transition-colors ${
            editor.isActive('orderedList') ? 'bg-gray-200 text-gray-900' : 'text-gray-600'
          }`}
          title="Numbered List"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 6h2v1H2v1h2v1H2v1h3V5H2v1zm0 7h2v-1H2v-1h3v3H2v-1zm0-4h3v1H3v1h2v3H2v-1h2v-1H2v-1zm5-5h10v2H7V4zm0 4h10v2H7V8zm0 4h10v2H7v-2z"/>
          </svg>
        </button>
      </div>

      {/* Editor Content */}
      <div className="flex-1 overflow-auto">
        <EditorContent editor={editor} className="h-full" />
      </div>
    </div>
  )
}

export default Editor
