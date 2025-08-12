import './globals.css'

export const metadata = {
  title: 'Gemini Chat',
  description: 'Chat with Gemini via Next.js + Supabase'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
