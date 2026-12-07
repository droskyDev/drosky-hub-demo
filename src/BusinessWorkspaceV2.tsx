import { useEffect, useState } from 'react'
import { CalendarDays, Clock3, Gift, Plus, Users, X, Check, Store, Crown } from 'lucide-react'
import type { Business } from './types'
import './BusinessWorkspace.css'

type Mod='appointments'|'loyalty'|'publicPage'|'promotions'|'analytics'
type Plan={id:string;name:string;price:number;modules:Mod[]}
const defaults:Plan[]=[
 {id:'citas',name:'Citas',price:199,modules:['appointments','publicPage']},
 {id:'lealtad',name:'Lealtad',price:149,modules:['loyalty','publicPage']},
 {id:'mixto',name:'Citas + Lealtad',price:299,modules:['appointments','loyalty','publicPage','promotions']},
 {id:'integral',name:'Integral',price:499,modules:['appointments','loyalty','publicPage','promotions','analytics']}
]
type Appt={id:string;customer:string;service:string;date:string;time:string;status:string;notes?:string}
const localDate=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
const today=localDate()
const sample:Appt[]=[
 {id:'A1',customer:'Emma Wilson',service:'Corte clásico',date:today,time:'10:30',status:'Pendiente'},
 {id:'A2',customer:'Mia Brooks',service:'Corte + barba',date:today,time:'12:00',status:'Confirmada'},
 {id:'A3',customer:'Olivia Carter',service:'Perfilado',date:today,time:'14:30',status:'Pendiente'},
 {id:'A4',customer:'Noah Bennett',service:'Corte clásico',date:localDateFromOffset(1),time:'09:00',status:'Confirmada'}
]
function localDateFromOffset(days:number){const d=new Date();d.setDate(d.getDate()+days);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function read<T>(key:string,fallback:T):T{try{const v=localStorage.getItem('drosky:'+key);return v?JSON.parse(v) as T:fallback}catch{return fallback}}
const names:Record<Mod,string>={appointments:'Citas y agenda',loyalty:'Lealtad',publicPage:'Página pública',promotions:'Promociones',analytics:'Analítica'}

export function BusinessWorkspaceV2({businesses,onClose}:{businesses:Business[];onClose:()=>void}){
 const [biz,setBiz]=useState(businesses[0]?.id||'')
 const [appointments,setAppointments]=useState<Appt[]>(()=>read('workspaceAppointments',sample))
 const [filter,setFilter]=useState('Todas')
 const [editing,setEditing]=useState<Appt|null>(null)
 const [date,setDate]=useState(today),[time,setTime]=useState('10:00'),[notes,setNotes]=useState('')
 const plans=read<Plan[]>('plans',defaults)
 const assignments=read<Record<string,string>>('planAssignments',Object.fromEntries(businesses.map((b,i)=>[b.id,defaults[Math.min(i,2)].id])))
 const plan=plans.find(p=>p.id===assignments[biz])||defaults[0]
 const business=businesses.find(b=>b.id===biz)
 const save=(next:Appt[])=>{setAppointments(next);localStorage.setItem('drosky:workspaceAppointments',JSON.stringify(next))}
 const change=(id:string,status:string)=>save(appointments.map(a=>a.id===id?{...a,status}:a))

 // En la demo, las citas aceptadas pasan a completadas al llegar su fecha y hora.
 useEffect(()=>{
  const completeExpired=()=>{
   setAppointments(current=>{
    let changed=false
    const next=current.map(a=>{
     if(a.status==='Confirmada'&&new Date(`${a.date}T${a.time}:00`).getTime()<=Date.now()){
      changed=true
      return {...a,status:'Completada'}
     }
     return a
    })
    if(changed)localStorage.setItem('drosky:workspaceAppointments',JSON.stringify(next))
    return changed?next:current
   })
  }
  completeExpired()
  const timer=window.setInterval(completeExpired,30000)
  return ()=>window.clearInterval(timer)
 },[])

 const rows=appointments
  .filter(a=>biz==='navaja'?a.id!=='A3':biz==='luma'?a.id==='A3':a.id!=='A3')
  .filter(a=>filter==='Hoy'?a.date===today:filter==='Próximas'?a.date>today:filter==='Pendientes'?a.status==='Pendiente':true)
  .sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))
 const edit=(a:Appt)=>{setEditing(a);setDate(a.date);setTime(a.time);setNotes(a.notes||'')}
 const submit=(e:React.FormEvent)=>{e.preventDefault();if(!editing)return
  const newDateTime=new Date(`${date}T${time}:00`).getTime()
  const next=appointments.map(a=>a.id===editing.id?{
   ...a,date,time,notes,
   status:a.status==='Completada'&&newDateTime>Date.now()?'Confirmada':a.status
  }:a)
  save(next);setEditing(null)
 }
 if(!business)return <div className="bw-overlay"><button onClick={onClose}>Cerrar</button></div>
 const pending=appointments.filter(a=>a.status==='Pendiente').length
 const todayCount=appointments.filter(a=>a.date===today).length
 const has=(m:Mod)=>plan.modules.includes(m)
 const add=()=>save([{id:'A'+Date.now(),customer:'Nuevo cliente',service:'Servicio por definir',date:today,time:'16:00',status:'Pendiente'},...appointments])

 return <div className="bw-overlay">
  <header className="bw-header"><div className="bw-brand"><span><Store/></span><div><b>{business.name}</b><small>Tu espacio de trabajo</small></div></div><div className="bw-tools"><label>Negocio <select value={biz} onChange={e=>setBiz(e.target.value)}>{businesses.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}</select></label><span><Crown size={13}/>{plan.name}</span><button onClick={onClose}><X size={16}/> Salir</button></div></header>
  <main className="bw-main"><div className="bw-welcome"><div><small>RESUMEN DE TU NEGOCIO</small><h1>Hola, {business.name}</h1><p>Organiza tu día y administra todo desde un mismo lugar.</p></div><button className="bw-primary" onClick={add}><Plus size={15}/> Nueva cita</button></div>
   <div className="bw-context-strip"><span>Tu panel</span><span>Agenda y operación diaria</span><span>Plan {plan.name}</span></div>
   <div className="bw-stats"><article><CalendarDays/><small>Citas de hoy</small><b>{todayCount}</b></article><article><Clock3/><small>Por confirmar</small><b>{pending}</b></article><article><Users/><small>Clientes</small><b>124</b></article><article><Gift/><small>Recompensas</small><b>{has('loyalty')?'18':'—'}</b></article></div>
   {has('appointments')&&<section className="bw-card"><div className="bw-card-head"><div><h2>Tu agenda</h2><p>Acepta, cancela o reagenda tus citas. Las citas confirmadas se completan al llegar su horario.</p></div><button onClick={add}><Plus size={14}/> Agregar</button></div>
    <div className="bw-filters">{['Todas','Hoy','Próximas','Pendientes'].map(f=><button className={filter===f?'active':''} key={f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
    {rows.map(a=><article className="bw-row" key={a.id}><div className="bw-time"><b>{a.time}</b><small>{new Date(a.date+'T12:00:00').toLocaleDateString('es-MX',{day:'numeric',month:'short'})}</small></div><div className="bw-person"><b>{a.customer}</b><small>{a.service}</small>{a.notes&&<small>{a.notes}</small>}</div><span className={'bw-status '+a.status.toLowerCase()}>{a.status}</span>
     <div className="bw-actions">
      {a.status==='Pendiente'&&<button className="yes" onClick={()=>change(a.id,'Confirmada')}>Aceptar</button>}
      {['Pendiente','Confirmada'].includes(a.status)&&<><button onClick={()=>edit(a)}>Reagendar</button><button onClick={()=>change(a.id,'Cancelada')}>Cancelar</button></>}
      {a.status==='Completada'&&<button onClick={()=>edit(a)}>Editar</button>}
     </div>
    </article>)}
    {rows.length===0&&<p className="bw-empty">No hay citas para este filtro.</p>}
   </section>}
   <div className="bw-lower"><section className="bw-card"><h3>Accesos rápidos</h3><button onClick={add}><Plus size={14}/> Registrar cita</button><button onClick={()=>setFilter('Pendientes')}><Clock3 size={14}/> Ver pendientes</button></section><section className="bw-card"><h3>Tu plan: {plan.name}</h3><p>Herramientas habilitadas para tu negocio.</p><div className="bw-tags">{plan.modules.map(m=><span key={m}><Check size={12}/>{names[m]}</span>)}</div></section></div>
  </main>
  {editing&&<div className="bw-modal"><form className="bw-form" onSubmit={submit}><button type="button" className="bw-x" onClick={()=>setEditing(null)}><X/></button><small>GESTIÓN DE CITA</small><h2>{editing.status==='Completada'?'Editar cita':'Reagendar cita'}</h2><p>{editing.customer} · {editing.service}</p><label>Nueva fecha<input type="date" required value={date} onChange={e=>setDate(e.target.value)}/></label><label>Nuevo horario<input type="time" required value={time} onChange={e=>setTime(e.target.value)}/></label><label>Nota interna<textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Motivo del cambio, instrucciones…"/></label><div className="bw-form-actions"><button type="button" onClick={()=>setEditing(null)}>Volver</button><button className="bw-primary">Guardar cambios</button></div></form></div>}
 </div>
}
