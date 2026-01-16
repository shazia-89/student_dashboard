import React, { useState, useMemo, useCallback } from 'react'
import StudentCard from '../components/StudentCard'
import { useNavigate } from 'react-router-dom'

export default function StudentsList({students,onDelete,onEdit}){
  const [search,setSearch] = useState('')
  const [sort,setSort] = useState('newest')
  const navigate = useNavigate()

  const filtered = useMemo(()=> {
    let arr = students.filter(s=> s.name.toLowerCase().includes(search.toLowerCase()))
    if(sort==='grade-desc') arr = arr.slice().sort((a,b)=>b.grade-a.grade)
    if(sort==='grade-asc') arr = arr.slice().sort((a,b)=>a.grade-b.grade)
    if(sort==='name') arr = arr.slice().sort((a,b)=>a.name.localeCompare(b.name))
    return arr
  },[students,search,sort])

  const handleEdit = useCallback((student)=>{
    navigate('/add-student',{state:{editing:student}})
  },[navigate])

  return (
    <div style={{display:'flex',gap:20}}>
      <div style={{flex:1}}>
        <div className="card">
          <div className="toolbar">
            <input className="input" placeholder="Search by name..." value={search} onChange={e=>setSearch(e.target.value)}/>
            <select className="input" value={sort} onChange={e=>setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="grade-desc">Grade ↓</option>
              <option value="grade-asc">Grade ↑</option>
              <option value="name">Name A→Z</option>
            </select>
            <button className="btn" onClick={()=>navigate('/add-student')}>Add Student</button>
          </div>
        </div>

        <div className="list">
          {filtered.length===0 && <div className="card small">No students found.</div>}
          {filtered.map(s=>(
            <StudentCard key={s.id} student={s} onDelete={onDelete} onEdit={handleEdit}/>
          ))}
        </div>
      </div>

      <aside style={{width:360}}>
        <div className="card">
          <div className="small">Total Students</div>
          <div className="stat"><div className="value">{students.length}</div></div>
          <div className="footer">Grades: avg, min, max shown in dashboard</div>
        </div>
      </aside>
    </div>
  )
}
