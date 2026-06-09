import { useState, useRef, useCallback } from 'react'

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export function useAgent() {
  const [isStreaming, setIsStreaming] = useState(false)
  const [response, setResponse] = useState('')
  const abortRef = useRef<AbortController | null>(null)

  const sendMessage = useCallback(async (
    message: string,
    history: ChatMessage[],
  ): Promise<string | null> => {
    setIsStreaming(true)
    setResponse('')
    let fullText = ''

    try {
      abortRef.current = new AbortController()
      const res = await fetch('/api/agent/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
        signal: abortRef.current.signal,
      })

      if (!res.ok || !res.body) {
        throw new Error(`Agent error: ${res.status}`)
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        let currentEvent = 'message'
        for (const line of lines) {
          if (line.startsWith('event:')) {
            currentEvent = line.slice(6).trim()
          } else if (line.startsWith('data:')) {
            const data = line.slice(5).trim()
            if (currentEvent === 'done') continue
            if (currentEvent === 'error') {
              try { fullText += JSON.parse(data).error } catch { fullText += data }
              continue
            }
            try {
              const parsed = JSON.parse(data)
              if (parsed.delta?.content) {
                for (const block of parsed.delta.content) {
                  if (block.type === 'text') {
                    fullText += block.text
                    setResponse(fullText)
                  }
                }
              } else if (typeof parsed.text === 'string') {
                fullText += parsed.text
                setResponse(fullText)
              }
            } catch {
              fullText += data
              setResponse(fullText)
            }
          }
        }
      }

      return fullText || null
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        console.error('[Agent]', err)
        return `Error: ${err.message}`
      }
      return null
    } finally {
      setIsStreaming(false)
      setResponse('')
    }
  }, [])

  const cancel = useCallback(() => {
    abortRef.current?.abort()
  }, [])

  return { sendMessage, isStreaming, response, cancel }
}
