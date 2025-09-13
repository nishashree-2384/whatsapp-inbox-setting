import React from 'react'
import formatDistanceToNow from 'date-fns/formatDistanceToNow'

function ChatTile({c, active, onClick}){
  return (
    <div onClick={onClick} className={`p-3 flex gap-3 items-start cursor-pointer hover:bg-gray-50 chat-tile ${active ? 'bg-gray-100' : ''}`}>
      <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">{c.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <div className="font-medium">{c.name}</div>
          <div className="text-xs text-gray-400">{formatDistanceToNow(new Date(c.lastTime), {addSuffix:true})}</div>
        </div>
        <div className="flex justify-between items-center text-sm text-gray-600 mt-1">
          <div className="truncate max-w-[10rem]">{c.lastMessage}</div>
          {c.unread ? <div className="bg-brand text-white text-xs px-2 py-0.5 rounded-full">{c.unread}</div> : null}
        </div>
      </div>
    </div>
  )
}

export default function ChatList({chats, selectedId, onSelect}){
  return (
    <div className="h-[calc(100vh-72px)] overflow-auto scroller">
      {chats.map(c => <ChatTile key={c.id} c={c} active={c.id===selectedId} onClick={()=>onSelect(c.id)} />)}
    </div>
  )
}
