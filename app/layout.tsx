import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contractor & Labour Agent',
  description: 'Attendance, payments, totals with a simple AI agent',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="border-b">
          <div className="container py-4 flex items-center justify-between">
            <h1 className="text-xl font-semibold">Contractor & Labour Agent</h1>
            <a className="text-sm text-blue-600 hover:underline" href="https://vercel.com" target="_blank" rel="noreferrer">Deployed on Vercel</a>
          </div>
        </header>
        <main className="container py-6">{children}</main>
        <footer className="border-t">
          <div className="container py-6 text-sm text-gray-500">? {new Date().getFullYear()} Contractor Agent</div>
        </footer>
      </body>
    </html>
  )
}
