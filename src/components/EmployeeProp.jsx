import React from 'react'

const EmployeeProp = ({employe}) => {
  return (
   <div className="card">
<h3>{employe.name}</h3>
<h3>{employe.salary}</h3>
<p>{employe.age}</p>
<p>{employe.city}</p>
    </div>
  )
}

export default EmployeeProp