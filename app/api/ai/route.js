import { NextResponse } from 'next/server'
import { AI } from 'ai'
import { GoogleGenerativeAI } from '@google/generative-ai'

export async function POST(req) {
  try {
    const body = await req.json()
    const messages = body.messages || [{ role: 'user', content: 'Hello' }]
    if (!messages || messages.length === 0) return NextResponse.json({ output: 'No messages provided' }, { status: 400 })

    // Try Vercel AI SDK first
    try {
      const aiClient = new AI({ apiKey: process.env.VERCEL_AI_API_KEY || undefined })
      const resp = await aiClient.chat.create({ model: 'gpt-4o-mini', messages })
      const out = resp.output?.[0]?.content?.map(c => c.text).join('') || (typeof resp === 'string' ? resp : null)
      if (out) return NextResponse.json({ output: out })
    } catch (err) {
      console.error('Vercel AI error (fallback to Google):', String(err))
    }

    // Fallback to Google Generative AI (Gemini)
    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY
    if (!apiKey) return NextResponse.json({ output: 'Missing GEMINI_API_KEY in server env' }, { status: 500 })

    const client = new GoogleGenerativeAI(apiKey)
    const modelNames = ['gemini-1.5-pro', 'gemini-1.5-flash', 'gemini-1.0']
    let text = null
    let lastErr = null

    const prompt = messages.map(m => `${m.role}: ${m.content}`).join('\n')

    for (const modelName of modelNames) {
      try {
        const model = client.getGenerativeModel({ model: modelName })
        const result = await model.generateContent(prompt)
        text = (result && result.response && typeof result.response.text === 'function') ? result.response.text() : (result.output?.[0]?.content?.[0]?.text || null)
        if (text) break
      } catch (e) {
        lastErr = e
        const msg = String(e).toLowerCase()
        if (msg.includes('quota') || msg.includes('429') || msg.includes('too many requests')) {
          continue
        }
      }
    }

    if (!text) {
      const message = lastErr ? String(lastErr) : 'AI did not return text'
      return NextResponse.json({ output: 'Error contacting AI: ' + message }, { status: 500 })
    }

    return NextResponse.json({ output: text })
  } catch (err) {
    console.error('Unexpected API error', err)
    return NextResponse.json({ output: 'Unexpected server error: ' + String(err) }, { status: 500 })
  }
}
