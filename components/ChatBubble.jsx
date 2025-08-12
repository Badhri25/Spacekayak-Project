import React from 'react'

export default function ChatBubble({ role, content }) {
  const isUser = role === 'user'
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} my-2`}>
      <div className={`max-w-[80%] p-3 rounded-2xl shadow-md whitespace-pre-wrap
        ${isUser ? 'bg-indigo-600 text-white' : 'bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-gray-100'}`}>
        {content}
      </div>
    </div>
  )
}
