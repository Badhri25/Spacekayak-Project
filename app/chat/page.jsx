'use client'
import React, { useEffect, useRef, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import ChatBubble from '../../components/ChatBubble'
import UploadDropzone from '../../components/UploadDropzone'
import ThemeToggle from '../../components/ThemeToggle'

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '')

export default function ChatPage() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [tokens, setTokens] = useState(0)
  const messagesEndRef = useRef(null)

  useEffect(()=>{
    (async ()=>{
      try {
        const { data } = await supabase.from('messages').select('*').order('created_at', { ascending: true }).limit(200)
        if (data) setMessages(data.map(m=>({ role: m.role, content: m.content })))
      } catch (e) {}
    })()
  },[])

  useEffect(()=>{
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  },[messages])

  function streamText(fullText, onChunk, onDone) {
    let i = 0
    const interval = setInterval(()=>{
      i++
      onChunk(fullText.slice(0, i))
      if (i >= fullText.length) {
        clearInterval(interval)
        onDone && onDone()
      }
    }, 12)
  }

  async function sendMessage() {
    if (!input.trim()) return
    const userMsg = { role: 'user', content: input }
    setMessages(prev=>[...prev, userMsg])
    setLoading(true)
    try {
      const res = await fetch('/api/ai', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ messages: [...messages, userMsg] }) })
      const data = await res.json()
      const aiText = data.output || 'No response'
      setMessages(prev=>[...prev, { role: 'assistant', content: '' }])
      streamText(aiText, (partial)=>{
        setMessages(prev=>{
          const copy = [...prev]
          copy[copy.length-1] = { role: 'assistant', content: partial }
          return copy
        })
      }, ()=>{
        try { supabase.from('messages').insert([{ user_id: null, role: 'assistant', content: aiText }]) } catch(e){}
      })

      try { await supabase.from('messages').insert([{ user_id: null, role: 'user', content: input }]) } catch(e){}
      setTokens(prev=>prev + Math.ceil(input.split(' ').length/0.75))
    } catch (e) {
      setMessages(prev=>[...prev, { role: 'assistant', content: 'Error contacting AI' }])
    }
    setInput('')
    setLoading(false)
  }

  const bgUrl = `https://source.unsplash.com/random/1920x1080/?technology,ai,abstract`

  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${bgUrl})` }} />
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />

      <header className="relative z-10 p-4 bg-indigo-600 text-white flex items-center justify-between">
        <h1 className="font-bold">Gemini Chat</h1>
        <div className="flex items-center gap-3">
          <div className="text-sm">Estimated tokens: {tokens}</div>
          <ThemeToggle />
        </div>
      </header>

      <main className="relative z-10 flex-1 p-4 overflow-auto space-y-3">
        {messages.map((m, i)=> <ChatBubble key={i} role={m.role} content={m.content} />)}
        <div ref={messagesEndRef} />
      </main>

      <div className="relative z-10 p-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
        <UploadDropzone onUpload={file => setMessages(prev=>[...prev, { role: 'user', content: 'Uploaded: ' + file.name }])} />
        <div className="flex gap-2 mt-2">
          <input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 p-2 rounded-lg border bg-white/70 dark:bg-gray-800/70 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400" placeholder="Ask something..." />
          <button onClick={sendMessage} className="px-4 py-2 bg-indigo-600 text-white rounded" disabled={loading}>{loading ? '...' : 'Send'}</button>
        </div>
      </div>
    </div>
  )
}
