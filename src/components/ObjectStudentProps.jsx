import React from 'react'

const ObjectStudentProps = ({student}) => {
  return (
    <div className="card">
<h3>{student.name}</h3>
<h3>{student.rollNo}</h3>
<p>{student.city}</p>
<p>{student.course}</p>
    </div>
  )
}

export default ObjectStudentProps