import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { LayoutDashboard, ClipboardCheck, MapPin, Bell, User, Clock3, CheckCircle2, AlertCircle, Upload } from 'lucide-react'
import DashboardShell from '../../components/layout/DashboardShell'
import { StatCard, PageHeader, StatusBadge, EmptyState } from '../../components/layout/Common'
import CampusMap from '../../components/maps/CampusMap'
import ComplaintConversation from '../../components/complaints/ComplaintConversation'
import { useApp } from '../../context/AppContext'

export const staffNav=[{label:'Dashboard',to:'/staff',icon:LayoutDashboard},{label:'Assigned Tasks',to:'/staff/tasks',icon:ClipboardCheck},{label:'Task Details',to:'/staff/task/CMP-1048',icon:Clock3},{label:'Campus Map',to:'/staff/map',icon:MapPin},{label:'Notifications',to:'/staff/notifications',icon:Bell},{label:'Profile',to:'/staff/profile',icon:User}]

export function StaffDashboard(){
  const {complaints}=useApp()
  const navigate=useNavigate()
  const assigned=complaints.filter(x=>x.staff==='Rahul Mehta' && x.status!== 'Resolved'&&x.status!== 'Closed')
  const pending=assigned.filter(x=>x.status==='Assigned').length
  const active=assigned.filter(x=>x.status==='In Progress').length
  const completed=complaints.filter(x=>['Resolved','Closed'].includes(x.status)).length
  const high=assigned.filter(x=>['High','Critical'].includes(x.priority))

  return <DashboardShell title="Dashboard" nav={staffNav}>
    <PageHeader title="Good morning, Rahul" subtitle="Review today's priority work and update active tasks." action={<button className="primary-btn" onClick={()=>navigate('/staff/tasks')}>View assigned tasks</button>}/>

    <section className="staff-work-summary">
      <div><span>Assigned</span><strong>{assigned.length}</strong></div>
      <div><span>Pending</span><strong>{pending}</strong></div>
      <div><span>In progress</span><strong>{active}</strong></div>
      <div><span>Completed</span><strong>{completed}</strong></div>
    </section>

    <div className="staff-dashboard-grid">
      <section className="panel priority-task-panel">
        <div className="panel-header"><div><span>Priority queue</span><h3>Tasks requiring attention</h3></div><button className="text-button" onClick={()=>navigate('/staff/tasks')}>All tasks</button></div>
        <div className="priority-task-list">{(high.length ? high : assigned).slice(0,5).map(item=>
          <button key={item.id} className="priority-task-row" onClick={()=>navigate(`/staff/task/${item.id}`)}>
            <span className={`task-priority-indicator ${item.priority.toLowerCase()}`}/>
            <div className="task-main"><strong>{item.title}</strong><small>{item.id} · {item.building} · {item.room}</small></div>
            <StatusBadge status={item.status}/>
            <span className="task-priority-text">{item.priority}</span>
          </button>
        )}</div>
      </section>

      <aside className="staff-shift-panel">
        <div className="panel-header"><div><span>Today's shift</span><h3>Work overview</h3></div></div>
        <dl className="shift-information">
          <div><dt>Primary team</dt><dd>Electrical and facilities</dd></div>
          <div><dt>Next task</dt><dd>{assigned[0]?.id || 'No task pending'}</dd></div>
          <div><dt>Service area</dt><dd>{assigned[0]?.building || 'Campus-wide'}</dd></div>
        </dl>
      </aside>
    </div>
  </DashboardShell>
}

export function StaffTasks(){const {complaints}=useApp();const navigate=useNavigate();const myTasks=complaints.filter(item=>item.staff==='Rahul Mehta');return <DashboardShell title="Assigned tasks" nav={staffNav}><PageHeader title="Assigned tasks" subtitle="Manage and update your maintenance assignments."/><section className="panel">{myTasks.length?<div className="task-list">{myTasks.map(item=><button key={item.id} className="task-row" onClick={()=>navigate(`/staff/task/${item.id}`)}><div className={`priority-dot ${item.priority.toLowerCase()}`}/><div><strong>{item.title}</strong><span>{item.id} · {item.category} · {item.building}</span></div><StatusBadge status={item.status}/><b>{item.priority}</b></button>)}</div>:<EmptyState icon={ClipboardCheck} title="No assigned tasks" text="Assigned complaints will appear here."/>}</section></DashboardShell>}

export function TaskDetails(){const {complaints,updateComplaint}=useApp();const {id}=useParams();const [notes,setNotes]=useState('');const [completion,setCompletion]=useState('');const [saved,setSaved]=useState(false);const item=complaints.find(x=>x.id===id)||complaints[0];if(!item)return <DashboardShell title="Task details" nav={staffNav}><EmptyState icon={ClipboardCheck} title="Task not found" text="Select an assigned task to view details."/></DashboardShell>;const save=(status)=>{updateComplaint(item.id,{status,department:item.department==='Pending Assignment'?'Maintenance':item.department,staff:'Rahul Mehta'});setSaved(true);setTimeout(()=>setSaved(false),1800)};return <DashboardShell title="Task details" nav={staffNav}><PageHeader title={item.id} subtitle={item.title} action={<StatusBadge status={item.status}/>}/><div className="detail-grid"><section className="panel detail-main"><div className="panel-header"><div><span>Task information</span><h3>Issue description</h3></div></div><p className="detail-description">{item.description}</p><dl className="info-grid"><div><dt>Building</dt><dd>{item.building}</dd></div><div><dt>Room</dt><dd>{item.room}</dd></div><div><dt>Priority</dt><dd>{item.priority}</dd></div><div><dt>Category</dt><dd>{item.category}</dd></div></dl><CampusMap complaints={[item]} height="270px"/></section><aside className="panel detail-side"><h3>Status update</h3><label>Status<select value={item.status} onChange={e=>updateComplaint(item.id,{status:e.target.value})}><option>Assigned</option><option>In Progress</option><option>On Hold</option><option>Resolved</option><option>Rejected</option></select></label><label>Work notes<textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Document progress or parts required."/></label><label>Completion notes<textarea value={completion} onChange={e=>setCompletion(e.target.value)} placeholder="Describe the completed work."/></label><label className="small-upload"><Upload size={18}/> Add completion photos<input type="file" accept="image/*" multiple/></label><button className="primary-btn full-btn" onClick={()=>save(item.status)}>{saved?'Saved locally':'Save update'}</button></aside></div><ComplaintConversation complaint={item}/></DashboardShell>}

export function StaffSimplePage({title,children}){return <DashboardShell title={title} nav={staffNav}><PageHeader title={title}/><section className="panel"><div className="simple-page-content">{children||<EmptyState icon={Bell} title={`${title} is ready`} text="This local demonstration page is connected to the selected staff workspace."/>}</div></section></DashboardShell>}
