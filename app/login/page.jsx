'use client'
import React, { useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '')

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) setError(error.message)
    else router.push('/chat')
  }

  async function sendMagicLink(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithOtp({ email })
    setLoading(false)
    if (error) setError(error.message)
    else router.push('/chat')
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form className="w-full max-w-md card p-6 rounded-2xl shadow-md" onSubmit={handleLogin}>
        <h2 className="text-2xl font-semibold mb-4">Welcome</h2>
        <input className="w-full p-2 rounded-md border mb-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input className="w-full p-2 rounded-md border mb-3" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <div className="flex gap-2">
          <button type="submit" className="flex-1 py-2 rounded bg-indigo-600 text-white">Sign in</button>
          <button onClick={sendMagicLink} type="button" className="flex-1 py-2 rounded border">Magic link</button>
        </div>
        {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
      </form>
    </div>
  )
}
