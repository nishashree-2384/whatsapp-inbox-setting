import React from 'react'

export default function Sidebar(){
  return (
    <div className="p-3 flex items-center gap-3 border-b">
      <button className="p-2 rounded hover:bg-gray-100" aria-label="Inbox">📥</button>
      <button className="p-2 rounded hover:bg-gray-100" aria-label="Settings">⚙️</button>
      <button className="p-2 rounded hover:bg-gray-100 ml-auto" aria-label="Profile">👤</button>
    </div>
  )
}
