import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const buildings = [
  { name:'Main Academic Building', position:[28.6139,77.2090], info:'Administration, lecture halls and offices' },
  { name:'Science & Technology Block', position:[28.6144,77.2096], info:'Science laboratories and faculty rooms' },
  { name:'Central Library', position:[28.6132,77.2084], info:'Library, reading halls and e-resource centre' },
]

const buildingIcon = L.divIcon({ className:'', html:'<div class="building-pin"><span></span></div>', iconSize:[28,28], iconAnchor:[14,28] })
const complaintIcon = (priority='Medium') => L.divIcon({ className:'', html:`<div class="complaint-pin ${priority.toLowerCase()}"><span></span></div>`, iconSize:[22,22], iconAnchor:[11,22] })

function LocationSelector({ onSelect }) {
  useMapEvents({ click(e) { onSelect?.([e.latlng.lat, e.latlng.lng]) } })
  return null
}

export default function CampusMap({ complaints=[], selectable=false, onSelect, height='360px' }) {
  return <div className="map-frame" style={{height}}>
    <MapContainer center={[28.6138,77.209]} zoom={17} scrollWheelZoom={false} style={{height:'100%', width:'100%'}}>
      <TileLayer attribution='&copy; OpenStreetMap contributors' url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'/>
      {buildings.map(building => <Marker key={building.name} position={building.position} icon={buildingIcon}><Popup><strong>{building.name}</strong><br/><small>{building.info}</small></Popup></Marker>)}
      {complaints.map(item => item.location && <Marker key={item.id} position={item.location} icon={complaintIcon(item.priority)}><Popup><strong>{item.id}</strong><br/>{item.title}<br/><small>{item.status} · {item.priority}</small></Popup></Marker>)}
      {selectable && <LocationSelector onSelect={onSelect}/>} 
    </MapContainer>
  </div>
}
