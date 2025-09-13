import React from 'react'

export default function MessageBubble({m}){
  const mine = m.from === 'me'
  return (
    <div className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
      <div className={`${mine ? 'bg-green-100 text-gray-900' : 'bg-white text-gray-800'} p-3 rounded-lg shadow-sm max-w-[70%]`}>
        <div className="whitespace-pre-wrap">{m.text}</div>
        <div className="text-xs text-gray-400 text-right mt-1">{new Date(m.time).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})} {mine ? '✓✓' : ''}</div>
      </div>
    </div>
  )
}
