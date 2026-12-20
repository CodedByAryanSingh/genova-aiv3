import { Bell, CheckCheck, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function NotificationDropdown({ open, onClose }) {
  const navigate = useNavigate()
  const { role, visibleNotifications, markNotificationRead, markAllNotificationsRead, clearNotifications } = useApp()

  if (!open) return null

  const openNotification = notification => {
    markNotificationRead(notification.id)
    onClose()
    navigate(notification.route || '/')
  }

  return (
    <div className="notification-dropdown" role="dialog" aria-label="Notifications">
      <div className="notification-dropdown-header">
        <div><span>Updates</span><strong>Notifications</strong></div>
        <div className="notification-dropdown-actions">
          <button type="button" onClick={markAllNotificationsRead} title="Mark all as read"><CheckCheck size={16}/></button>
          <button type="button" onClick={clearNotifications} title="Clear notifications"><Trash2 size={15}/></button>
        </div>
      </div>
      <div className="notification-dropdown-list">
        {visibleNotifications.length ? visibleNotifications.slice(0,8).map(notification => (
          <button type="button" className="notification-dropdown-item" key={notification.id} onClick={() => openNotification(notification)}>
            <span className="notification-source"><Bell size={14}/></span>
            <span><strong>{notification.title}</strong><small>{notification.message}</small><em>{notification.complaintId ? `${notification.complaintId} · ` : ''}{new Date(notification.createdAt).toLocaleString([], {dateStyle:'medium', timeStyle:'short'})}</em></span>
          </button>
        )) : <div className="notification-empty"><Bell size={24}/><strong>No notifications</strong><small>New local updates will appear here.</small></div>}
      </div>
      <button type="button" className="notification-view-all" onClick={() => { onClose(); navigate(role === 'staff' ? '/staff/notifications' : role === 'admin' ? '/admin/notifications' : '/student/notifications') }}>View all notifications</button>
    </div>
  )
}
