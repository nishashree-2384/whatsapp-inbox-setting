import React, { useState, useRef, useEffect } from 'react'
import MessageBubble from './MessageBubble'

const emojiList = ['😊','👍','🎉','🙏','🔥','😂','❤️']

export default function ChatWindow({chat, onSend}){
  const [text, setText] = useState('')
  const [showEmoji, setShowEmoji] = useState(false)
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(()=>{ endRef.current?.scrollIntoView({behavior:'smooth'}) }, [chat])

  function handleSend(){
    if (!text.trim()) return
    const msg = { id: 'm'+Date.now(), from:'me', text: text.trim(), time: new Date().toISOString(), status: 'sent' }
    onSend(msg)
    setText('')
    setShowEmoji(false)
    // simulate typing indicator for incoming reply
    setTyping(true)
    setTimeout(()=> setTyping(false), 1200)
  }

  function onKey(e){ if (e.key==='Enter' && !e.shiftKey){ e.preventDefault(); handleSend() } }

  function addEmoji(em){
    setText(t => t + em)
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b p-3 bg-white flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">{chat.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
        <div className="flex-1">
          <div className="font-semibold">{chat.name}</div>
          <div className="text-xs text-gray-500">{chat.phone}</div>
        </div>
        <div className="text-xs text-gray-400">{chat.messages.length} messages</div>
      </div>

      <div className="flex-1 overflow-auto p-4 scroller">
        <div className="flex flex-col gap-3 max-w-3xl">
          {chat.messages.map(m => <MessageBubble key={m.id} m={m} />)}
          {typing && <div className="flex items-center"><div className="p-2 bg-white rounded-lg shadow-sm"><div className="flex items-center"><div className="typing-dot"></div><div className="typing-dot"></div><div className="typing-dot"></div></div></div></div>}
          <div ref={endRef} />
        </div>
      </div>

      <div className="p-3 bg-white border-t">
        <div className="flex gap-2 items-end">
          <div className="relative flex-1">
            <textarea value={text} onChange={(e)=>setText(e.target.value)} onKeyDown={onKey} placeholder="Type a message" className="w-full resize-none border rounded px-3 py-2 text-sm" rows={1} />
            <div className="absolute right-2 bottom-2 flex gap-1">
              <button title="Emoji" className="p-1 rounded hover:bg-gray-100" onClick={() => setShowEmoji(s => !s)}>😊</button>
            </div>
            {showEmoji && <div className="absolute right-2 bottom-10 bg-white border rounded p-2 shadow flex gap-1">{emojiList.map(em=> <button key={em} onClick={()=>addEmoji(em)} className="p-1">{em}</button>)}</div>}
          </div>
          <button className="bg-brand text-white px-4 rounded" onClick={handleSend} aria-label="send">Send</button>
        </div>
      </div>
    </div>
  )
}
