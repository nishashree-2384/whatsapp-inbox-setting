# WhatsInbox - Final Submission (Frontend Only)

This project is a WhatsApp-style business inbox UI (Mini-CRM) built with **Vite + React + TailwindCSS**.

## Submission Checklist
- ✅ Hosted on Netlify/Vercel: (add your live link)
- ✅ GitHub repo: (add your GitHub URL)
- ✅ Loom video: (add Loom URL)

## Features Implemented
- Sidebar (Inbox, Settings, Profile)
- Chat List (name, last message, timestamp, unread badge)
- Chat Window (send messages, typing input)
- Message Bubble UI (left/right, ticks)
- Customer Info Card (tags, order ID)
- Header (logo + search)
- Responsive design (desktop + mobile)

### Bonus (Optional) Implemented
- Tag suggestion placeholder (in Customer Card)
- Reply button with emoji support (emoji quick picker)
- Hover & typing micro-interactions (CSS + JS)
- Mobile view toggle (top-right) to switch between list/chat view

## How to run
1. Install Node.js (v16+)
2. Extract the ZIP
3. In project folder run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the URL (usually http://localhost:5173)

## Folder structure
```
whats-inbox-final/
├─ index.html
├─ package.json
├─ src/
│  ├─ main.jsx
│  ├─ index.css
│  ├─ App.jsx
│  ├─ mock-data.json
│  └─ components/
│     ├─ Sidebar.jsx
│     ├─ ChatList.jsx
│     ├─ ChatWindow.jsx
│     ├─ MessageBubble.jsx
│     └─ CustomerCard.jsx
```

Notes:
- This is frontend-only. All data is mock JSON.
- The UI simulates message send, reply, and incoming mock replies.
