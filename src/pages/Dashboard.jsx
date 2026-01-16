import React, { useMemo } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'

const COLORS = ['#4f9dff','#7ee787','#ffd166','#ff6b6b','#b197fc']

export default function Dashboard({students}){
  const stats = useMemo(()=>{
    if(students.length===0) return {avg:0,min:0,max:0,byGroup:[]}
    const grades = students.map(s=>Number(s.grade))
    const avg = (grades.reduce((a,b)=>a+b,0)/grades.length).toFixed(1)
    const min = Math.min(...grades)
    const max = Math.max(...grades)
    const groups = Object.values(students.reduce((acc,s)=>{
      acc[s.group] = acc[s.group] || {name:s.group, total:0, count:0}
      acc[s.group].total += Number(s.grade)
      acc[s.group].count += 1
      return acc
    },{})).map(g=>({name:g.name, avg: Math.round(g.total/g.count)}))
    return {avg,min,max,byGroup:groups}
  },[students])

  const pieData = stats.byGroup.map(g=>({name:g.name,value:g.avg}))
  const barData = students.map(s=>({name:s.name, grade: Number(s.grade)})).slice(0,10)

  return (
    <div className="grid">
      <div>
        <div className="card">
          <h3>Overview</h3>
          <div style={{display:'flex',gap:18,marginTop:12}}>
            <div className="stat"><div className="small">Average</div><div className="value">{stats.avg}</div></div>
            <div className="stat"><div className="small">Min</div><div className="value">{stats.min}</div></div>
            <div className="stat"><div className="small">Max</div><div className="value">{stats.max}</div></div>
          </div>
        </div>

        <div className="card" style={{marginTop:12}}>
          <h3>Grade by Group (avg)</h3>
          {pieData.length===0 ? <div className="small">No data</div> : (
            <div style={{height:220}}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} label>
                    {pieData.map((entry,index)=><Cell key={index} fill={COLORS[index % COLORS.length]}/>)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card" style={{marginTop:12}}>
          <h3>Top 10 Recent Grades</h3>
          {barData.length===0 ? <div className="small">No data</div> : (
            <div style={{height:240}}>
              <ResponsiveContainer>
                <BarChart data={barData}>
                  <XAxis dataKey="name" hide/>
                  <YAxis/>
                  <Tooltip/>
                  <Bar dataKey="grade"/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      <aside style={{width:360}}>
        <div className="card">
          <h4>Quick Actions</h4>
          <div style={{display:'flex',flexDirection:'column',gap:8,marginTop:8}}>
            <button className="btn" onClick={()=>{navigator.clipboard.writeText(JSON.stringify(students))}}>Copy Data (JSON)</button>
            <button className="btn" onClick={()=>{
              const csv = ['name,group,grade', ...students.map(s=>`${s.name},${s.group},${s.grade}`)].join('\n')
              const blob = new Blob([csv],{type:'text/csv'})
              const url = URL.createObjectURL(blob)
              const a = document.createElement('a'); a.href = url; a.download='students.csv'; a.click()
            }}>Export CSV</button>
          </div>
          <div className="footer">Use these to prepare submission or backup your data.</div>
        </div>
      </aside>
    </div>
  )
}
