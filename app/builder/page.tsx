'use client'

import { useState, useEffect } from 'react'

interface FAQ {
  id: string
  question: string
  answer: string
}

export default function FAQBuilder() {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem('faqs')
    if (stored) {
      setFaqs(JSON.parse(stored))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('faqs', JSON.stringify(faqs))
  }, [faqs])

  const addFAQ = () => {
    if (question && answer) {
      const newFAQ: FAQ = {
        id: Date.now().toString(),
        question,
        answer
      }
      setFaqs([...faqs, newFAQ])
      setQuestion('')
      setAnswer('')
    }
  }

  const removeFAQ = (id: string) => {
    setFaqs(faqs.filter(faq => faq.id !== id))
  }

  const exportFAQs = () => {
    const dataStr = JSON.stringify(faqs, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    const exportFileDefaultName = 'faqs.json'
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  const importFAQs = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string)
          setFaqs(imported)
        } catch (error) {
          alert('Invalid JSON file')
        }
      }
      reader.readAsText(file)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-teal-700 mb-8">FAQ Builder</h1>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4">Add New FAQ</h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <textarea
              placeholder="Answer"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded h-24"
            />
            <button
              onClick={addFAQ}
              className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700"
            >
              Add FAQ
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4">Import/Export FAQs</h2>
          <div className="space-x-4">
            <button
              onClick={exportFAQs}
              className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
            >
              Export FAQs
            </button>
            <label className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 cursor-pointer">
              Import FAQs
              <input
                type="file"
                accept=".json"
                onChange={importFAQs}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.id} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
              <p className="text-gray-600 mb-4">{faq.answer}</p>
              <button
                onClick={() => removeFAQ(faq.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}