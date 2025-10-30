import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'Instant FAQ Builder & Support Bot',
  description: 'Make Answers Happen. Everywhere.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans">
        <nav className="bg-teal-600 text-white p-4">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-xl font-bold">Instant FAQ Builder</Link>
            <div className="space-x-4">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/builder" className="hover:underline">Build FAQ</Link>
              <Link href="/chat" className="hover:underline">Test Bot</Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}