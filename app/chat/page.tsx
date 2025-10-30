'use client'

import { useState, useEffect } from 'react'

interface FAQ {
  id: string
  question: string
  answer: string
}

interface Message {
  id: string
  text: string
  isBot: boolean
}

export default function ChatBot() {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem('faqs')
    if (stored) {
      setFaqs(JSON.parse(stored))
    }
  }, [])

  const findAnswer = (query: string): string => {
    const lowerQuery = query.toLowerCase()
    for (const faq of faqs) {
      if (faq.question.toLowerCase().includes(lowerQuery) ||
          lowerQuery.includes(faq.question.toLowerCase())) {
        return faq.answer
      }
    }
    return "I'm sorry, I don't have an answer for that. Please try rephrasing your question."
  }

  const sendMessage = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isBot: false
    }

    setMessages(prev => [...prev, userMessage])

    const answer = findAnswer(input)
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: answer,
      isBot: true
    }

    setTimeout(() => {
      setMessages(prev => [...prev, botMessage])
    }, 500)

    setInput('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendMessage()
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-teal-700 mb-8">Test Your FAQ Bot</h1>

        <div className="bg-white rounded-lg shadow-md h-96 flex flex-col">
          <div className="flex-1 p-4 overflow-y-auto">
            {messages.length === 0 && (
              <p className="text-gray-500 text-center">Start a conversation with your FAQ bot!</p>
            )}
            {messages.map((message) => (
              <div key={message.id} className={`mb-4 ${message.isBot ? 'text-left' : 'text-right'}`}>
                <div className={`inline-block p-3 rounded-lg max-w-xs ${
                  message.isBot ? 'bg-gray-200 text-gray-800' : 'bg-teal-600 text-white'
                }`}>
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t">
            <div className="flex">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask a question..."
                className="flex-1 p-2 border border-gray-300 rounded-l"
              />
              <button
                onClick={sendMessage}
                className="bg-teal-600 text-white px-4 py-2 rounded-r hover:bg-teal-700"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}