import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const AppContext = createContext(null)

export const defaultTheme = {
  heading: 'Jigyasa University campus operations',
  subtitle: 'Report campus issues, follow progress and keep facilities ready for learning.',
  accent: '#233B5D', background: '#F4F6F8', overlay: 58, position: 'center', fit: 'cover', heroImage: '',
}

const initialComplaints = [
  { id:'CMP-1048', title:'Ceiling fan is not working', description:'The fan above the third bench is making noise and is not rotating.', category:'Electrical', priority:'High', building:'Academic Block', room:'S-302', status:'In Progress', submitted:'2026-12-18', department:'Electrical', staff:'Rahul Mehta', studentId:'student-1', studentName:'Aryan Singh', location:[30.3165,78.0322], photos:[] },
  { id:'CMP-1047', title:'Washroom water leakage', description:'Continuous water leakage near the west washroom entrance.', category:'Plumbing', priority:'Critical', building:'Main Academic', room:'Ground Floor', status:'Assigned', submitted:'2026-12-17', department:'Plumbing', staff:'Anita Das', studentId:'student-1', studentName:'Aryan Singh', location:[30.3167,78.0325], photos:[] },
  { id:'CMP-1043', title:'Projector display flickering', description:'The classroom projector flickers after 10 minutes of use.', category:'Classroom', priority:'Medium', building:'Central Library', room:'C-210', status:'Resolved', submitted:'2026-12-15', department:'AV Systems', staff:'Vikram Singh', studentId:'student-2', studentName:'Diya Patel', location:[30.3162,78.0318], photos:[] },
]

const safeParse = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback }
}
const uid = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2,8)}`

export function AppProvider({ children }) {
  const [complaints, setComplaints] = useState(() => safeParse('genova-complaints', initialComplaints))
  const [messages, setMessages] = useState(() => safeParse('genova-messages', []))
  const [notifications, setNotifications] = useState(() => safeParse('genova-notifications', []))
  const [theme, setTheme] = useState(() => safeParse('genova-theme', defaultTheme))
  const [role, setRole] = useState(() => {
    const stored = localStorage.getItem('genova-role')
    const routeRole = window.location.pathname.split('/')[1]
    return ['student','staff','admin'].includes(routeRole) ? routeRole : (stored || '')
  })

  useEffect(() => localStorage.setItem('genova-complaints', JSON.stringify(complaints)), [complaints])
  useEffect(() => localStorage.setItem('genova-messages', JSON.stringify(messages)), [messages])
  useEffect(() => localStorage.setItem('genova-notifications', JSON.stringify(notifications)), [notifications])
  useEffect(() => localStorage.setItem('genova-theme', JSON.stringify(theme)), [theme])
  useEffect(() => { role ? localStorage.setItem('genova-role', role) : localStorage.removeItem('genova-role') }, [role])

  useEffect(() => {
    const sync = event => {
      if (event.key === 'genova-complaints') setComplaints(safeParse(event.key, initialComplaints))
      if (event.key === 'genova-messages') setMessages(safeParse(event.key, []))
      if (event.key === 'genova-notifications') setNotifications(safeParse(event.key, []))
      if (event.key === 'genova-theme') setTheme(safeParse(event.key, defaultTheme))
      if (event.key === 'genova-role' && event.newValue) setRole(event.newValue)
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  useEffect(() => {
    const syncRole = () => {
      const routeRole = window.location.pathname.split('/')[1]
      if (['student','staff','admin'].includes(routeRole)) setRole(routeRole)
    }
    window.addEventListener('popstate', syncRole)
    return () => window.removeEventListener('popstate', syncRole)
  }, [])

  const createNotification = useCallback((value) => {
    setNotifications(current => {
      const dedupeKey = value.dedupeKey
      if (dedupeKey && current.some(item => item.dedupeKey === dedupeKey)) return current
      return [{ id:uid('notice'), createdAt:new Date().toISOString(), readBy:[], ...value }, ...current].slice(0,300)
    })
  }, [])

  const addComplaint = useCallback((complaint) => {
    const sequence = Math.floor(1000 + Math.random() * 8000)
    const next = {
      ...complaint,
      id:`GEN-${sequence}`,
      status:'Submitted',
      submitted:new Date().toISOString().slice(0,10),
      department:'Pending Assignment',
      staff:'Unassigned',
      studentId:complaint.studentId || 'student-1',
      studentName:complaint.studentName || 'Aryan Singh',
      photos:complaint.photos || [],
    }
    setComplaints(current => [next, ...current])
    createNotification({
      dedupeKey:`submitted-${next.id}`,
      recipientRoles:['admin'], recipientStudentIds:[], recipientStaffNames:[],
      title:'New complaint submitted',
      message:`New complaint by ${next.studentName} — ${next.category} issue at ${next.building}, ${next.room}.`,
      complaintId:next.id,
      route:'/admin/complaints', sender:`${next.studentName}`,
    })
    return next
  }, [createNotification])

  const updateComplaint = useCallback((id, patch) => {
    const previous = complaints.find(item => item.id === id)
    setComplaints(current => current.map(item => item.id === id ? { ...item, ...patch } : item))
    if (!previous) return

    const next = { ...previous, ...patch }
    if (patch.staff && patch.staff !== previous.staff && patch.staff !== 'Unassigned') {
      createNotification({
        dedupeKey:`assigned-${id}-${patch.staff}`,
        recipientRoles:['admin'], recipientStudentIds:[next.studentId], recipientStaffNames:[patch.staff],
        title:'Complaint assigned',
        message:`${id} was assigned to ${patch.staff}.`, complaintId:id,
        route:'/staff/task/'+id, sender:'Campus Admin',
      })
    }
    if (patch.status && patch.status !== previous.status) {
      createNotification({
        dedupeKey:`status-${id}-${patch.status}-${new Date().toDateString()}`,
        recipientRoles:['admin'], recipientStudentIds:[next.studentId], recipientStaffNames:next.staff && next.staff !== 'Unassigned' ? [next.staff] : [],
        title:'Complaint status updated', message:`${id} is now ${patch.status}.`, complaintId:id,
        route:`/student/track/${id}`, sender:'Campus Admin',
      })
    }
  }, [complaints, createNotification])

  const assignComplaint = useCallback((id, department, staff) => {
    updateComplaint(id, { department, staff, status:'Assigned' })
  }, [updateComplaint])

  const sendMessage = useCallback(({ complaintId, text, senderRole, senderName }) => {
    if (!text?.trim()) return
    const complaint = complaints.find(item => item.id === complaintId)
    const message = { id:uid('message'), complaintId, text:text.trim(), senderRole, senderName, createdAt:new Date().toISOString() }
    setMessages(current => [...current, message])

    if (senderRole === 'student') {
      createNotification({ dedupeKey:`message-${message.id}`, recipientRoles:['admin'], recipientStudentIds:[], recipientStaffNames:complaint?.staff && complaint.staff !== 'Unassigned' ? [complaint.staff] : [], title:'New student message', message:`${senderName}: ${text.trim()} · ${complaintId}`, complaintId, route:`/admin/complaints`, sender:senderName })
    } else if (senderRole === 'staff') {
      createNotification({ dedupeKey:`message-${message.id}`, recipientRoles:['admin'], recipientStudentIds:complaint ? [complaint.studentId] : [], recipientStaffNames:[], title:'New staff reply', message:`${senderName}: ${text.trim()} · ${complaintId}`, complaintId, route:`/student/track/${complaintId}`, sender:senderName })
    } else {
      createNotification({ dedupeKey:`message-${message.id}`, recipientRoles:[], recipientStudentIds:complaint ? [complaint.studentId] : [], recipientStaffNames:complaint?.staff && complaint.staff !== 'Unassigned' ? [complaint.staff] : [], title:'New admin message', message:`Campus Admin: ${text.trim()} · ${complaintId}`, complaintId, route:`/student/track/${complaintId}`, sender:'Campus Admin' })
    }
  }, [complaints, createNotification])

  const getMessages = useCallback((complaintId) => messages.filter(item => item.complaintId === complaintId), [messages])

  const visibleNotifications = useMemo(() => {
    const recipient = role === 'student' ? 'student-1' : role === 'staff' ? 'Rahul Mehta' : role === 'admin' ? 'admin' : ''
    return notifications.filter(item => {
      if (role === 'admin') return item.recipientRoles?.includes('admin')
      if (role === 'staff') return item.recipientStaffNames?.includes(recipient)
      if (role === 'student') return item.recipientStudentIds?.includes(recipient)
      return false
    })
  }, [notifications, role])

  const unreadCount = useMemo(() => {
    const recipientKey = role === 'student' ? 'student-1' : role === 'staff' ? 'Rahul Mehta' : role === 'admin' ? 'admin' : ''
    return visibleNotifications.filter(item => !item.readBy?.includes(recipientKey)).length
  }, [visibleNotifications, role])

  const markNotificationRead = useCallback(id => {
    const recipientKey = role === 'student' ? 'student-1' : role === 'staff' ? 'Rahul Mehta' : role === 'admin' ? 'admin' : ''
    setNotifications(current => current.map(item => item.id === id ? { ...item, readBy:[...(item.readBy || []).includes(recipientKey) ? item.readBy : [...(item.readBy || []),recipientKey]] } : item))
  }, [role])

  const markAllNotificationsRead = useCallback(() => {
    const recipientKey = role === 'student' ? 'student-1' : role === 'staff' ? 'Rahul Mehta' : role === 'admin' ? 'admin' : ''
    setNotifications(current => current.map(item => visibleNotifications.some(v => v.id === item.id) ? { ...item, readBy:[...(item.readBy || []).includes(recipientKey) ? item.readBy : [...(item.readBy || []),recipientKey]] } : item))
  }, [role, visibleNotifications])

  const clearNotifications = useCallback(() => {
    const visibleIds = new Set(visibleNotifications.map(item => item.id))
    setNotifications(current => current.filter(item => !visibleIds.has(item.id)))
  }, [visibleNotifications])

  const value = useMemo(() => ({ complaints, messages, notifications, visibleNotifications, unreadCount, theme, role, setRole, setTheme, addComplaint, updateComplaint, assignComplaint, sendMessage, getMessages, markNotificationRead, markAllNotificationsRead, clearNotifications, createNotification }), [complaints, messages, notifications, visibleNotifications, unreadCount, theme, role, setTheme, addComplaint, updateComplaint, assignComplaint, sendMessage, getMessages, markNotificationRead, markAllNotificationsRead, clearNotifications, createNotification])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)
