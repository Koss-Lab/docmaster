import { useEffect } from 'react'

interface KeyboardShortcutsOptions {
  onCommandK: () => void
  onResearch: () => void
}

export function useKeyboardShortcuts({ onCommandK, onResearch }: KeyboardShortcutsOptions) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Command/Ctrl + K
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault()
        onCommandK()
      }

      // Command/Ctrl + Shift + R
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key === 'r') {
        event.preventDefault()
        onResearch()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onCommandK, onResearch])
}
