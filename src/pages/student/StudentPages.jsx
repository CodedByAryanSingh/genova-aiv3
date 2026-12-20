import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { LayoutDashboard, PlusCircle, ClipboardList, MapPin, Bell, MessageSquare, User, ShieldCheck, AlertCircle, Clock3, CheckCircle2, Upload, Search } from 'lucide-react'
import DashboardShell from '../../components/layout/DashboardShell'
import { StatCard, PageHeader, StatusBadge, EmptyState } from '../../components/layout/Common'
import CampusMap from '../../components/maps/CampusMap'
import { useApp } from '../../context/AppContext'
import ComplaintConversation from '../../components/complaints/ComplaintConversation'

export const studentNav=[
 {label:'Dashboard',to:'/student',icon:LayoutDashboard},{label:'Submit Complaint',to:'/student/submit',icon:PlusCircle},{label:'My Complaints',to:'/student/complaints',icon:ClipboardList},{label:'Track Complaint',to:'/student/track',icon:MapPin},{label:'Campus Map',to:'/student/map',icon:MapPin},{label:'Notifications',to:'/student/notifications',icon:Bell},{label:'Feedback',to:'/student/feedback',icon:MessageSquare},{label:'Profile',to:'/student/profile',icon:User},{label:'Security Settings',to:'/student/security',icon:ShieldCheck}
]

export function StudentDashboard(){
  const {complaints,visibleNotifications}=useApp()
  const navigate=useNavigate()
  const mine=complaints.filter(item=>item.studentId==='student-1')
  const pending=mine.filter(x=>['Submitted','Under Review','Assigned'].includes(x.status)).length
  const active=mine.filter(x=>x.status==='In Progress').length
  const resolved=mine.filter(x=>['Resolved','Closed'].includes(x.status)).length

  return <DashboardShell title="Dashboard" nav={studentNav}>
    <PageHeader title="Good morning, Aryan" subtitle="A clear view of your campus maintenance activity." action={<button className="primary-btn" onClick={()=>navigate('/student/submit')}><PlusCircle size={17}/> Submit complaint</button>}/>

    <section className="student-summary-strip" aria-label="Complaint summary">
      <div><span>Total complaints</span><strong>{mine.length}</strong><small>Across this semester</small></div>
      <div><span>Pending</span><strong>{pending}</strong><small>Awaiting action</small></div>
      <div><span>In progress</span><strong>{active}</strong><small>Maintenance underway</small></div>
      <div><span>Resolved</span><strong>{resolved}</strong><small>Completed requests</small></div>
    </section>

    <div className="student-dashboard-grid">
      <section className="panel recent-work-panel">
        <div className="panel-header"><div><span>Recent activity</span><h3>Your latest reports</h3></div><button onClick={()=>navigate('/student/complaints')} className="text-button">View history</button></div>
        <ComplaintTable items={mine.slice(0,4)} compact={true}/>
      </section>

      <aside className="student-side-column">
        <section className="panel quick-actions-panel">
          <div className="panel-header"><div><span>Quick actions</span><h3>Continue working</h3></div></div>
          <div className="quick-actions-list">
            <button onClick={()=>navigate('/student/submit')}><PlusCircle size={18}/><span><strong>New complaint</strong><small>Report a campus issue</small></span></button>
            <button onClick={()=>navigate('/student/track')}><MapPin size={18}/><span><strong>Track progress</strong><small>View complaint timeline</small></span></button>
            <button onClick={()=>navigate('/student/map')}><MapPin size={18}/><span><strong>Campus map</strong><small>Find buildings and rooms</small></span></button>
          </div>
        </section>
        <section className="panel notification-panel">
          <div className="panel-header"><div><span>Updates</span><h3>Notifications</h3></div></div>
          <div className="notification-list">{visibleNotifications.slice(0,3).map(n=><div className="notification-item" key={n.id}><i className={n.readBy?.includes('student-1') ? '' : 'unread'}/><div><strong>{n.title}</strong><p>{n.message}</p><small>{new Date(n.createdAt).toLocaleString([], {dateStyle:'medium',timeStyle:'short'})}</small></div></div>)}</div>
        </section>
      </aside>
    </div>

    <section className="panel campus-overview-panel">
      <div className="panel-header"><div><span>Campus overview</span><h3>Complaint locations</h3></div><button className="text-button" onClick={()=>navigate('/student/map')}>Open map</button></div>
      <CampusMap complaints={mine} height="280px"/>
    </section>
  </DashboardShell>
}

function ComplaintTable({items,compact=false}){const navigate=useNavigate();return <div className="table-wrap"><table><thead><tr><th>ID</th><th>Complaint</th><th>Category</th><th>Status</th><th>Submitted</th></tr></thead><tbody>{items.map(item=><tr key={item.id} onClick={()=>navigate(`/student/track/${item.id}`)}><td><b>{item.id}</b></td><td><strong>{item.title}</strong><small>{item.building} · {item.room}</small></td><td>{item.category}</td><td><StatusBadge status={item.status}/></td><td>{item.submitted}</td></tr>)}</tbody></table></div>}

export function SubmitComplaint(){const {addComplaint}=useApp();const navigate=useNavigate();const [photos,setPhotos]=useState([]);const [location,setLocation]=useState(null);const [submitted,setSubmitted]=useState(null);const [form,setForm]=useState({title:'',description:'',category:'Electrical',priority:'Medium',building:'Main Academic',room:''});const update=e=>setForm({...form,[e.target.name]:e.target.value});const photoChange=e=>{const files=[...e.target.files].slice(0,4);Promise.all(files.map(file=>new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.readAsDataURL(file)}))).then(setPhotos)};const submit=e=>{e.preventDefault();const result=addComplaint({...form,location:location||[28.6139,77.2090],photos:photos});setSubmitted(result);};if(submitted)return <DashboardShell title="Submit complaint" nav={studentNav}><div className="success-card"><div className="success-icon"><CheckCircle2 size={32}/></div><h1>Complaint submitted</h1><p>Your complaint <b>{submitted.id}</b> has been added to the maintenance queue.</p><div className="success-actions"><button className="primary-btn" onClick={()=>navigate(`/student/track/${submitted.id}`)}>Track complaint</button><button className="secondary-btn" onClick={()=>setSubmitted(null)}>Submit another</button></div></div></DashboardShell>;return <DashboardShell title="Submit complaint" nav={studentNav}><PageHeader title="Submit a complaint" subtitle="Provide clear details to help the maintenance team respond quickly."/><form className="form-layout" onSubmit={submit}><section className="panel form-panel"><div className="panel-header"><div><span>Complaint details</span><h3>Describe the issue</h3></div><div className="demo-pill">Demo AI suggestions</div></div><div className="form-grid"><label>Complaint title<input name="title" value={form.title} onChange={update} placeholder="e.g. Broken classroom fan" required/></label><label>Category<select name="category" value={form.category} onChange={update}><option>Electrical</option><option>Plumbing</option><option>Furniture</option><option>Cleaning</option><option>Internet</option><option>Classroom</option><option>Laboratory</option><option>Other</option></select></label><label className="full">Detailed description<textarea name="description" value={form.description} onChange={update} placeholder="Describe what happened, symptoms and any safety concerns." required/></label><label>Priority<select name="priority" value={form.priority} onChange={update}><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></label><label>Building<select name="building" value={form.building} onChange={update}><option>Main Academic</option><option>Science Block</option><option>Central Library</option><option>Sports Complex</option><option>Student Centre</option></select></label><label>Room or area<input name="room" value={form.room} onChange={update} placeholder="e.g. Room 302" required/></label></div><div className="ai-suggestion"><span>Demo AI summary</span><p>{form.description ? `${form.category} · ${form.priority} priority. ${form.description.slice(0,110)}${form.description.length>110?'…':''}` : 'Suggestions will appear after entering complaint details.'}</p></div></section><section className="panel form-panel"><div className="panel-header"><div><span>Location</span><h3>Select on campus map</h3></div></div><CampusMap selectable onSelect={setLocation} height="260px"/><p className="map-selection"><MapPin size={15}/>{location?`Selected: ${location[0].toFixed(4)}, ${location[1].toFixed(4)}`:'No location selected — a campus location will be suggested.'}</p></section><section className="panel form-panel"><div className="panel-header"><div><span>Photographs</span><h3>Upload supporting images</h3></div></div><label className="upload-zone"><Upload size={26}/><strong>Choose photographs</strong><span>JPG, PNG or WebP · up to 4 images</span><input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={photoChange}/></label>{photos.length>0&&<div className="photo-preview">{photos.map((src,i)=><img src={src} key={i} alt={`Preview ${i+1}`}/>)}</div>}</section><div className="form-actions"><button type="button" className="secondary-btn" onClick={()=>navigate(-1)}>Cancel</button><button className="primary-btn">Submit complaint</button></div></form></DashboardShell>}

export function StudentComplaints(){const {complaints}=useApp();const [q,setQ]=useState('');const myComplaints=complaints.filter(item=>item.studentId==='student-1');const filtered=myComplaints.filter(x=>`${x.id} ${x.title} ${x.category}`.toLowerCase().includes(q.toLowerCase()));return <DashboardShell title="My complaints" nav={studentNav}><PageHeader title="My complaints" subtitle="Review and manage all submitted maintenance requests."/><section className="panel"><div className="toolbar"><label className="search-box"><Search size={16}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search complaints"/></label></div>{filtered.length?<ComplaintTable items={filtered}/>:<EmptyState icon={ClipboardList} title="No complaints found" text="Try another search or submit a new complaint."/>}</section></DashboardShell>}

export function TrackComplaint(){const {complaints}=useApp();const {id}=useParams();const item=id?complaints.find(x=>x.id===id&&x.studentId==='student-1'):complaints.find(x=>x.studentId==='student-1');if(!item)return <DashboardShell title="Track complaint" nav={studentNav}><EmptyState icon={ClipboardList} title="No complaint selected" text="Submit a complaint to begin tracking."/></DashboardShell>;const stages=['Submitted','Under Review','Assigned','In Progress','Resolved','Closed'];const current=stages.indexOf(item.status)<0?0:stages.indexOf(item.status);return <DashboardShell title="Track complaint" nav={studentNav}><PageHeader title={item.id} subtitle={item.title}/><div className="detail-grid"><section className="panel detail-main"><div className="panel-header"><div><span>Progress timeline</span><h3>Current status: {item.status}</h3></div><StatusBadge status={item.status}/></div><div className="timeline">{stages.map((stage,i)=><div className={`timeline-step ${i<current?'done':i===current?'active':''}`} key={stage}><span>{i<current?'✓':i+1}</span><div><strong>{stage}</strong><small>{i===current?'Latest update':i<current?'Completed':'Pending'}</small></div></div>)}</div></section><aside className="panel detail-side"><h3>Complaint details</h3><dl><dt>Category</dt><dd>{item.category}</dd><dt>Priority</dt><dd>{item.priority}</dd><dt>Location</dt><dd>{item.building} · {item.room}</dd><dt>Submitted</dt><dd>{item.submitted}</dd><dt>Department</dt><dd>{item.department}</dd><dt>Assigned staff</dt><dd>{item.staff}</dd></dl></aside></div><section className="panel"><div className="panel-header"><div><span>Description</span><h3>Issue information</h3></div></div><p className="detail-description">{item.description}</p></section><section className="panel"><div className="panel-header"><div><span>Conversation</span><h3>Updates and messages</h3></div></div><ComplaintConversation complaint={item}/></section></DashboardShell>}

export function SimpleStudentPage({title,children}){return <DashboardShell title={title} nav={studentNav}><PageHeader title={title}/><section className="panel"><div className="simple-page-content">{children||<EmptyState icon={Bell} title={`${title} is ready`} text="This demonstration section is available in the local frontend."/>}</div></section></DashboardShell>}
