import React, { useState } from 'react'

export default function CustomerCard({chat}){
  const [tag, setTag] = useState('')
  const [tags, setTags] = useState(chat.tags || [])

  function addTag(){ if(!tag.trim()) return; setTags(prev=>[...prev, tag.trim()]); setTag('') }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center">{chat.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
        <div>
          <div className="font-semibold">{chat.name}</div>
          <div className="text-sm text-gray-500">{chat.phone}</div>
        </div>
      </div>

      <div className="bg-gray-50 p-3 rounded">
        <div className="text-xs text-gray-500">Order</div>
        <div className="font-medium">{chat.orderId}</div>
      </div>

      <div>
        <div className="text-xs text-gray-500">Tags</div>
        <div className="flex gap-2 mt-2 flex-wrap">
          {tags.map(t=> <div key={t} className="text-xs px-2 py-1 bg-gray-100 rounded">{t}</div>)}
        </div>
        <div className="mt-3 flex gap-2">
          <input value={tag} onChange={(e)=>setTag(e.target.value)} placeholder="Suggest a tag (e.g. Order, Repeat Buyer)" className="border rounded px-2 py-1 text-sm flex-1" />
          <button onClick={addTag} className="px-3 py-1 border rounded text-sm">Add</button>
        </div>
      </div>

      <div>
        <button className="w-full border rounded py-2">View order details</button>
      </div>
    </div>
  )
}
