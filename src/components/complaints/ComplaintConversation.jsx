import { useState } from 'react'
import { Send } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function ComplaintConversation({ complaint, compact=false }) {
  const { role, getMessages, sendMessage } = useApp()
  const [text, setText] = useState('')
  const messages = getMessages(complaint.id)

  const submit = event => {
    event.preventDefault()
    if (!text.trim()) return
    const senderName = role === 'student' ? 'Aryan Singh' : role === 'staff' ? 'Rahul Mehta' : 'Campus Admin'
    sendMessage({ complaintId:complaint.id, text, senderRole:role, senderName })
    setText('')
  }

  return (
    <section className={`panel conversation-panel ${compact ? 'compact' : ''}`}>
      <div className="panel-header"><div><span>Communication</span><h3>Complaint conversation</h3></div></div>
      <div className="conversation-thread">
        {messages.length ? messages.map(message => {
          const own = (role === 'student' && message.senderRole === 'student') || (role === 'staff' && message.senderRole === 'staff') || (role === 'admin' && message.senderRole === 'admin')
          return <article className={`conversation-message ${own ? 'own' : ''}`} key={message.id}><strong>{message.senderName}</strong><p>{message.text}</p><small>{new Date(message.createdAt).toLocaleString([], {dateStyle:'medium',timeStyle:'short'})}</small></article>
        }) : <div className="conversation-empty">No messages yet. Start a local conversation for this complaint.</div>}
      </div>
      <form className="conversation-compose" onSubmit={submit}>
        <input value={text} onChange={event => setText(event.target.value)} placeholder="Write a message" aria-label="Write a message" />
        <button className="primary-btn" type="submit"><Send size={16}/> Send</button>
      </form>
    </section>
  )
}
