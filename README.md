# DocFlow - AI-Native Document Editor

DocFlow is an AI-powered document editor inspired by Cursor's approach to coding. It brings intelligent AI assistance directly into your writing workflow, making document creation faster, smarter, and more delightful.

## ✨ Features

### 🎯 Core Features

- **Rich Text Editor**: Clean, modern editor powered by Tiptap with support for:
  - Bold, italic formatting
  - Multiple heading levels (H1, H2, H3)
  - Bullet and numbered lists
  - Links
  - Real-time auto-save to localStorage

- **Command Bar (⌘K)**: Natural language commands for AI assistance
  - "Make this more concise"
  - "Add bullet points summarizing this"
  - "Rewrite in a professional tone"
  - "Expand this section with more detail"

- **Inline AI Suggestions**: Floating toolbar appears on text selection
  - Quick actions: Improve, Shorten, Expand, Change tone
  - Ghost text suggestions
  - Accept (Tab) or Reject (Esc)

- **Research Mode (⌘⇧R)**: AI-powered research assistant
  - Ask questions and get sourced answers
  - Insert results directly into your document
  - Built-in citation support

- **Document Intelligence Panel**: Sidebar showing:
  - Auto-generated document outline
  - Key points summary
  - Word count and reading time
  - Q&A about your document

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/docflow.git
cd docflow
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## 🎨 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Editor**: Tiptap (ProseMirror-based)
- **Styling**: Tailwind CSS
- **AI**: Anthropic Claude API (claude-sonnet-4-20250514)
- **Build Tool**: Vite
- **Storage**: localStorage (MVP)

## ⌨️ Keyboard Shortcuts

- `⌘K` / `Ctrl+K`: Open command bar
- `⌘⇧R` / `Ctrl+Shift+R`: Toggle research panel
- `Tab`: Accept AI suggestion
- `Esc`: Reject suggestion / Close modals
- `⌘B` / `Ctrl+B`: Bold
- `⌘I` / `Ctrl+I`: Italic

## 🏗️ Project Structure

```
docflow/
├── src/
│   ├── components/          # React components
│   │   ├── Editor.tsx       # Main text editor
│   │   ├── CommandBar.tsx   # Command palette
│   │   ├── FloatingToolbar.tsx
│   │   ├── ResearchPanel.tsx
│   │   └── DocumentPanel.tsx
│   ├── hooks/              # Custom React hooks
│   │   └── useKeyboardShortcuts.ts
│   ├── services/           # API services
│   │   └── claudeApi.ts    # Claude API integration
│   ├── utils/              # Utility functions
│   │   └── debounce.ts
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🎯 Design Principles

1. **Minimal and Fast**: No bloat, instant feel
2. **Keyboard-First**: Power users rarely need to touch the mouse
3. **AI Feels Native**: Not a chatbot sidebar, but integrated into the workflow
4. **Professional Aesthetic**: Inspired by Cursor, Linear, and Figma

## 🔮 Roadmap

- [ ] Real-time collaboration
- [ ] Cloud sync and storage
- [ ] Export to PDF, Markdown, Word
- [ ] Templates library
- [ ] Version history
- [ ] Multi-document workspace
- [ ] Custom AI prompts/workflows
- [ ] Browser extensions

## 📝 Notes on API Integration

The Claude API integration is set up to use the Anthropic API. In production:

1. You'll need to add authentication via API keys
2. Consider implementing rate limiting
3. Add error handling and retry logic
4. Cache frequent requests to reduce costs

For the MVP/demo version running in Claude Artifacts, no API key is needed.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for any purpose.

## 🙏 Acknowledgments

- Inspired by [Cursor](https://cursor.sh) - the AI-first code editor
- Built with [Tiptap](https://tiptap.dev) - headless editor framework
- Powered by [Anthropic Claude](https://anthropic.com) - advanced AI assistant

---

**Made with ✨ by the DocFlow team**

*"Like Cursor, but for documents"*
