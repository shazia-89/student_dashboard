import React, { useState, useEffect, useCallback } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import StudentsList from './pages/StudentsList'
import AddStudent from './pages/AddStudent'
import Dashboard from './pages/Dashboard'

export default function App(){
  const [students, setStudents] = useState([])

  useEffect(()=>{
    try{
      const raw = localStorage.getItem('students_v2')
      if(raw) setStudents(JSON.parse(raw))
    }catch(e){}
  },[])

  useEffect(()=>{ localStorage.setItem('students_v2', JSON.stringify(students)) },[students])

  const addStudent = useCallback((s)=>{
    // upsert: if id exists, replace; else prepend
    setStudents(prev=>{
      if(s.id){
        return prev.map(p=>p.id===s.id? s : p)
      }
      return [{...s, id:Date.now()}, ...prev]
    })
  },[])

  const deleteStudent = useCallback((id)=>{
    setStudents(prev=>prev.filter(p=>p.id!==id))
  },[])

  return (
    <>
      <header>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/students">Student List</Link>
        <Link to="/add-student">Add Student</Link>
        <div style={{marginLeft:'auto'}} className="small">Advanced Student Dashboard</div>
      </header>
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard students={students}/>}/>
          <Route path="/dashboard" element={<Dashboard students={students}/>}/>
          <Route path="/students" element={<StudentsList students={students} onDelete={deleteStudent} onEdit={addStudent}/>}/>
          <Route path="/add-student" element={<AddStudent onAdd={addStudent}/>}/>
        </Routes>
      </div>
    </>
  )
}
