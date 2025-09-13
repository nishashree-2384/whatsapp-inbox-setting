import React, { useEffect, useState } from 'react'
import chatsData from './mock-data.json'
import Sidebar from './components/Sidebar'
import ChatList from './components/ChatList'
import ChatWindow from './components/ChatWindow'
import CustomerCard from './components/CustomerCard'

export default function App() {
  const [chats, setChats] = useState(chatsData.chats)
  const [selectedId, setSelectedId] = useState(chats[0]?.id || null)
  const [mobileView, setMobileView] = useState('both') // 'list' | 'chat' | 'both'

  useEffect(() => {
    if (!chats.find(c => c.id === selectedId) && chats[0]) setSelectedId(chats[0].id)
  }, [chats, selectedId])

  function updateChatMessages(chatId, newMessage) {
    setChats(prev => prev.map(c => c.id === chatId ? {...c, messages: [...c.messages, newMessage], lastMessage: newMessage.text, lastTime: newMessage.time, unread: 0 } : c))
    // simulate a mock reply after 1s
    setTimeout(()=>{
      const reply = { id: 'm'+(Date.now()+1), from:'customer', text: 'Thanks for the quick reply! 😊', time: new Date().toISOString(), status: 'delivered' }
      setChats(prev => prev.map(c => c.id === chatId ? {...c, messages: [...c.messages, reply], lastMessage: reply.text, lastTime: reply.time } : c))
    }, 1200)
  }

  const selectedChat = chats.find(c => c.id === selectedId)

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b py-3 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-gradient-to-tr from-brand to-accent flex items-center justify-center text-white font-bold">B</div>
          <h1 className="text-lg font-semibold">Inbox</h1>
        </div>
        <div className="flex items-center gap-3">
          <input placeholder="Search messages or customers" className="border rounded px-3 py-2 text-sm hidden sm:block w-72" />
          <button className="px-3 py-2 border rounded text-sm" onClick={()=> setMobileView(mv => mv==='both'?'list':'both')}>Toggle Mobile View</button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        <div className={`w-80 md:w-96 border-r bg-white ${mobileView==='chat' ? 'hidden sm:block' : ''}`}>
          <Sidebar />
          <ChatList chats={chats} selectedId={selectedId} onSelect={(id)=>{ setSelectedId(id); if(window.innerWidth<640) setMobileView('chat')}} />
        </div>

        <div className={`flex-1 flex flex-col bg-gray-50 ${mobileView==='list' ? 'hidden sm:flex' : ''}`}>
          {selectedChat ? (
            <ChatWindow chat={selectedChat} onSend={(msg) => updateChatMessages(selectedChat.id, msg)} />
          ) : (
            <div className="flex-1 flex items-center justify-center">Select a chat</div>
          )}
        </div>

        <aside className="hidden xl:block w-96 border-l bg-white p-4 overflow-auto">
          {selectedChat ? <CustomerCard chat={selectedChat} /> : <div>Select a chat</div>}
        </aside>
      </main>
    </div>
  )
}
