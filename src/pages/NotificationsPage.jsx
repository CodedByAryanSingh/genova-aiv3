import { Bell, CheckCheck, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import DashboardShell from '../components/layout/DashboardShell'
import { useApp } from '../context/AppContext'

export default function NotificationsPage({ nav, title='Notifications' }) {
  const navigate = useNavigate()
  const { role, visibleNotifications, unreadCount, markNotificationRead, markAllNotificationsRead, clearNotifications } = useApp()

  const openNotification = notification => {
    markNotificationRead(notification.id)
    navigate(notification.route || `/${role}`)
  }

  const recipientKey = role === 'student' ? 'student-1' : role === 'staff' ? 'Rahul Mehta' : role === 'admin' ? 'admin' : ''

  return (
    <DashboardShell title={title} nav={nav}>
      <div className="page-header"><div><h1>Notifications</h1><p>{unreadCount ? `${unreadCount} unread update${unreadCount === 1 ? '' : 's'}` : 'You are all caught up.'}</p></div></div>
      <section className="notification-page-list">
        <div className="notification-page-toolbar">
          <button className="secondary-btn" type="button" onClick={markAllNotificationsRead}><CheckCheck size={16}/> Mark all as read</button>
          <button className="secondary-btn" type="button" onClick={clearNotifications}><Trash2 size={16}/> Clear</button>
        </div>
        {visibleNotifications.length ? visibleNotifications.map(notification => {
          const unread = !notification.readBy?.includes(recipientKey)
          return <button type="button" key={notification.id} className={`notification-page-item ${unread ? 'is-unread' : ''}`} onClick={() => openNotification(notification)}>
            <Bell size={18}/>
            <div><strong>{notification.title}</strong><p>{notification.message}</p><small>{notification.complaintId ? `${notification.complaintId} · ` : ''}{new Date(notification.createdAt).toLocaleString([], {dateStyle:'medium',timeStyle:'short'})}</small></div>
            {unread && <span className="status-badge">Unread</span>}
          </button>
        }) : <div className="notification-empty"><Bell size={26}/><strong>No notifications</strong><small>Updates for this portal will appear here.</small></div>}
      </section>
    </DashboardShell>
  )
}
