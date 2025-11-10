interface ClaudeMessage {
  role: 'user' | 'assistant'
  content: string
}

interface ClaudeRequest {
  model: string
  max_tokens: number
  messages: ClaudeMessage[]
}

interface ClaudeResponse {
  content: Array<{ text: string }>
}

const CLAUDE_API_ENDPOINT = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-4-20250514'

export async function callClaude(
  prompt: string
): Promise<string> {
  try {
    const messages: ClaudeMessage[] = [
      {
        role: 'user',
        content: prompt,
      },
    ]

    const requestBody: ClaudeRequest = {
      model: MODEL,
      max_tokens: 4096,
      messages,
    }

    const response = await fetch(CLAUDE_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(requestBody),
    })

    if (!response.ok) {
      throw new Error(`Claude API error: ${response.statusText}`)
    }

    const data: ClaudeResponse = await response.json()
    return data.content[0].text
  } catch (error) {
    console.error('Error calling Claude API:', error)
    throw error
  }
}

export async function improveText(text: string, instruction: string): Promise<string> {
  const prompt = `${instruction}\n\nText to modify:\n${text}\n\nProvide only the improved text without any explanations or additional commentary.`
  return callClaude(prompt)
}

export async function executeChatCommand(selectedText: string, command: string): Promise<string> {
  let prompt = ''

  const lowerCommand = command.toLowerCase()

  if (lowerCommand.includes('concise') || lowerCommand.includes('shorter')) {
    prompt = `Make the following text more concise while preserving key information:\n\n${selectedText}`
  } else if (lowerCommand.includes('expand') || lowerCommand.includes('detail')) {
    prompt = `Expand this text with more detail and explanation:\n\n${selectedText}`
  } else if (lowerCommand.includes('professional')) {
    prompt = `Rewrite this in a professional business tone:\n\n${selectedText}`
  } else if (lowerCommand.includes('bullet') || lowerCommand.includes('summarize')) {
    prompt = `Summarize this text as clear bullet points:\n\n${selectedText}`
  } else if (lowerCommand.includes('data') || lowerCommand.includes('statistics')) {
    prompt = `Add relevant data and statistics to support this text:\n\n${selectedText}`
  } else {
    // Generic command
    prompt = `${command}\n\nText:\n${selectedText}`
  }

  return callClaude(prompt)
}

export async function researchQuery(query: string): Promise<string> {
  const prompt = `Research and provide a concise, well-sourced answer to this question: ${query}\n\nProvide specific facts, data, and cite sources where possible. Format your response in a clear, structured way.`
  return callClaude(prompt)
}

export async function analyzeDocument(content: string, question: string): Promise<string> {
  const prompt = `Analyze the following document and answer this question: ${question}\n\nDocument content:\n${content}`
  return callClaude(prompt)
}

export async function generateOutline(content: string): Promise<string> {
  const prompt = `Extract and generate a structured outline from this document. Use markdown format with appropriate headings:\n\n${content}`
  return callClaude(prompt)
}

export async function generateSummary(content: string): Promise<string> {
  const prompt = `Provide a concise summary of the key points in this document:\n\n${content}`
  return callClaude(prompt)
}
