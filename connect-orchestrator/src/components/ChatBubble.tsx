import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Maximize2, Minimize2, RotateCcw } from 'lucide-react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  suggestedQueries?: string[]
}

const SUGGESTED_QUESTIONS = [
  "Which pumps are at risk of failure this week?",
  "What is our current SLA compliance?",
  "How much could we save shifting pumps to off-peak?",
  "Compare truck fuel costs vs pump energy costs",
]

export function ChatBubble() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isStreaming, setIsStreaming] = useState(false)
  const [streamStatus, setStreamStatus] = useState('')
  const [response, setResponse] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, response])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100)
  }, [open])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])

  const parseAgentStream = async (res: Response): Promise<{ text: string; suggestedQueries: string[] }> => {
    const reader = res.body?.getReader()
    const decoder = new TextDecoder()
    let fullText = ''
    let suggestedQueries: string[] = []
    let buffer = ''

    if (!reader) return { text: '', suggestedQueries: [] }

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      let currentEvent = ''
      for (const line of lines) {
        if (line.startsWith('event: ')) {
          currentEvent = line.slice(7).trim()
        } else if (line.startsWith('data: ')) {
          const dataStr = line.slice(6).trim()
          if (dataStr === '[DONE]' || dataStr === '{}') continue

          try {
            const data = JSON.parse(dataStr)

            // Status updates
            if (currentEvent === 'response.status' && data.message) {
              setStreamStatus(data.message)
            }

            // Text delta — streaming text chunks (primary method)
            if (currentEvent === 'response.text.delta' && data.text) {
              fullText += data.text
              setResponse(fullText)
            }

            // Content block delta — alternative streaming format
            if (currentEvent === 'response.content_block.delta') {
              if (data.delta?.text) {
                fullText += data.delta.text
                setResponse(fullText)
              }
            }

            // Final response with all content blocks (fallback for non-streaming)
            if (currentEvent === 'response' && data.content) {
              for (const block of data.content) {
                if (block.type === 'text' && block.text) {
                  if (!fullText.includes(block.text.trim())) {
                    fullText += block.text
                    setResponse(fullText)
                  }
                }
                if (block.type === 'tool_result' && block.content) {
                  for (const inner of block.content) {
                    if (inner.type === 'json' && inner.json?.text) {
                      if (!fullText.includes(inner.json.text.trim())) {
                        fullText += inner.json.text + '\n'
                        setResponse(fullText)
                      }
                    }
                  }
                }
                if (block.type === 'suggested_queries' && block.suggested_queries) {
                  suggestedQueries = block.suggested_queries.map((q: any) => q.query || q)
                }
              }
            }

            // Suggested queries event
            if (currentEvent === 'response.suggested_queries' && data.suggested_queries) {
              suggestedQueries = data.suggested_queries.map((q: any) => q.query || q)
            }

            // Legacy simple format fallback
            if (!currentEvent && data.text) {
              fullText += data.text
              setResponse(fullText)
            }
          } catch {}
        }
      }
    }

    return { text: fullText, suggestedQueries }
  }

  const handleSend = async (text?: string) => {
    const msg = (text || input).trim()
    if (!msg || isStreaming) return
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: msg }])
    setIsStreaming(true)
    setStreamStatus('Connecting...')
    setResponse('')

    try {
      const res = await fetch('/api/agent/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg }),
      })

      if (!res.ok) {
        setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${res.status} ${res.statusText}` }])
        setIsStreaming(false)
        setStreamStatus('')
        return
      }

      const { text: responseText, suggestedQueries } = await parseAgentStream(res)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: responseText || 'No response received.',
        suggestedQueries: suggestedQueries.length > 0 ? suggestedQueries : undefined,
      }])
    } catch (err: any) {
      setMessages(prev => [...prev, { role: 'assistant', content: `Connection error: ${err.message}` }])
    } finally {
      setIsStreaming(false)
      setStreamStatus('')
      setResponse('')
    }
  }

  const clearChat = () => {
    setMessages([])
    setResponse('')
  }

  const sizeClass = expanded
    ? 'fixed inset-4 sm:inset-8 w-auto h-auto'
    : 'fixed bottom-20 right-5 w-[480px] h-[600px]'

  return (
    <>
      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            layout
            className={`${sizeClass} rounded-2xl overflow-hidden flex flex-col z-50 shadow-2xl shadow-black/60 border border-white/10 bg-[#0C0E16]/95 backdrop-blur-2xl`}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06] flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#29B5E8" />
                </svg>
                <span className="text-sm font-semibold text-slate-200">Cortex Agent</span>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={clearChat}
                  title="Clear chat"
                  className="w-7 h-7 rounded-md flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="w-7 h-7 rounded-md flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-colors"
                >
                  {expanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="w-7 h-7 rounded-md flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 min-h-0">
              {messages.length === 0 && !isStreaming && (
                <div className="space-y-4">
                  <div className="text-center py-6">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-3">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#29B5E8" />
                      </svg>
                    </div>
                    <p className="text-base font-semibold text-slate-200">Ask anything about your operations</p>
                    <p className="text-xs text-slate-500 mt-1.5">Pumps, trucks, maintenance, energy, SLA — powered by real-time data</p>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {SUGGESTED_QUESTIONS.map((q, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(q)}
                        className="w-full text-left px-4 py-3 rounded-xl text-[13px] text-slate-400 hover:text-slate-200 hover:bg-white/[0.05] border border-white/[0.06] hover:border-white/[0.12] transition-all"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg, i) => (
                <div key={i}>
                  {/* User message */}
                  {msg.role === 'user' && (
                    <div className="flex justify-end">
                      <div className="max-w-[80%] px-4 py-2.5 rounded-2xl rounded-br-sm text-[13px] bg-blue-600 text-white leading-relaxed">
                        {msg.content}
                      </div>
                    </div>
                  )}

                  {/* Assistant message with markdown */}
                  {msg.role === 'assistant' && (
                    <div className="flex gap-3 justify-start">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#29B5E8" />
                        </svg>
                      </div>
                      <div className={`${expanded ? 'max-w-[80%]' : 'max-w-[90%]'} px-5 py-4 rounded-2xl rounded-tl-sm bg-white/[0.03] border border-white/[0.06]`}>
                        <div className="chat-markdown">
                          <Markdown remarkPlugins={[remarkGfm]}>{msg.content}</Markdown>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Suggested follow-up queries */}
                  {msg.role === 'assistant' && msg.suggestedQueries && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {msg.suggestedQueries.map((q, j) => (
                        <button
                          key={j}
                          onClick={() => handleSend(q)}
                          className="text-[11px] px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 hover:bg-blue-500/20 hover:border-blue-500/30 transition-colors leading-tight"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Streaming response with markdown */}
              {isStreaming && response && (
                <div className="flex gap-3 justify-start">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#29B5E8" />
                    </svg>
                  </div>
                  <div className={`${expanded ? 'max-w-[80%]' : 'max-w-[90%]'} px-5 py-4 rounded-2xl rounded-tl-sm bg-white/[0.03] border border-white/[0.06]`}>
                    <div className="chat-markdown">
                      <Markdown remarkPlugins={[remarkGfm]}>{response}</Markdown>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                      <span className="text-[10px] text-slate-500">Generating...</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Loading state */}
              {isStreaming && !response && (
                <div className="flex justify-start">
                  <div className="px-5 py-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex flex-col gap-2.5 min-w-[200px]">
                    <div className="h-1 w-full bg-white/[0.06] rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500/60 rounded-full animate-[indeterminate_2s_ease-in-out_infinite]" style={{ width: '40%' }} />
                    </div>
                    {streamStatus && (
                      <span className="text-[11px] text-slate-400">{streamStatus}</span>
                    )}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="px-5 py-4 border-t border-white/[0.06] flex-shrink-0">
              <div className="flex gap-2.5">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about your operations..."
                  disabled={isStreaming}
                  className="flex-1 px-4 py-3 rounded-xl text-[13px] bg-white/[0.04] border border-white/[0.08] text-slate-200 placeholder:text-slate-600 outline-none focus:border-blue-500/40 transition-colors"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={isStreaming || !input.trim()}
                  className="w-11 h-11 rounded-xl flex items-center justify-center bg-blue-600 hover:bg-blue-500 disabled:opacity-30 transition-colors flex-shrink-0"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        animate={!open ? {
          boxShadow: [
            '0 0 20px rgba(37,99,235,0.4), 0 0 40px rgba(37,99,235,0.2)',
            '0 0 30px rgba(37,99,235,0.6), 0 0 60px rgba(37,99,235,0.3)',
            '0 0 20px rgba(37,99,235,0.4), 0 0 40px rgba(37,99,235,0.2)',
          ],
        } : {}}
        transition={!open ? { duration: 2, repeat: Infinity, ease: 'easeInOut' } : {}}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center z-50 transition-colors border ${
          open
            ? 'bg-white/[0.06] border-white/10 shadow-lg'
            : 'bg-blue-600 border-blue-400/60 shadow-[0_0_30px_rgba(37,99,235,0.5)]'
        }`}
      >
        {open ? (
          <X className="w-5 h-5 text-slate-400" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </motion.button>
    </>
  )
}
