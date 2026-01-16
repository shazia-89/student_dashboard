import React from 'react'
export default React.memo(function StudentCard({student,onDelete,onEdit}){
  return (
    <div className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
      <div>
        <div style={{fontWeight:700}}>{student.name}</div>
        <div className="small">Group: {student.group}</div>
        <div className="small">Grade: {student.grade}</div>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:8}}>
        <button className="btn" onClick={()=>onEdit(student)}>Edit</button>
        <button style={{background:'#ff6b6b'}} onClick={()=>onDelete(student.id)}>Delete</button>
      </div>
    </div>
  )
})
