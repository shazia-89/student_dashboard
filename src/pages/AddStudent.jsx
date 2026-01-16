import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'

const Schema = Yup.object({
  name: Yup.string().min(2,'Too short').required('Required'),
  group: Yup.string().required('Required'),
  grade: Yup.number().min(0,'Min 0').max(100,'Max 100').required('Required')
})

export default function AddStudent({ onAdd }){
  const nav = useNavigate()
  const { state } = useLocation()
  const editing = state?.editing

  useEffect(()=>{ window.scrollTo(0,0) },[])

  return (
    <div className="card" style={{maxWidth:720}}>
      <h2>{editing ? 'Edit Student' : 'Add New Student'}</h2>
      <Formik initialValues={{
        name: editing?.name || '',
        group: editing?.group || '',
        grade: editing?.grade || ''
      }} validationSchema={Schema}
      onSubmit={(values,{setSubmitting})=>{
        if(editing){
          onAdd({...values, id: editing.id})
        } else {
          onAdd(values)
        }
        setSubmitting(false)
        nav('/students')
      }}>
        <Form>
          <div className="form-field">
            <label className="small">Name</label>
            <Field name="name" className="input" />
            <ErrorMessage name="name" component="div" style={{color:'#ff7675'}}/>
          </div>

          <div className="form-field">
            <label className="small">Group</label>
            <Field name="group" className="input" />
            <ErrorMessage name="group" component="div" style={{color:'#ff7675'}}/>
          </div>

          <div className="form-field">
            <label className="small">Grade (0 - 100)</label>
            <Field type="number" name="grade" className="input" />
            <ErrorMessage name="grade" component="div" style={{color:'#ff7675'}}/>
          </div>

          <div style={{display:'flex',gap:8}}>
            <button className="btn" type="submit">{editing ? 'Save' : 'Add Student'}</button>
            <button type="button" onClick={()=>nav('/students')}>Cancel</button>
          </div>
        </Form>
      </Formik>
    </div>
  )
}
