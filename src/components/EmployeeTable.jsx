import React from 'react'

const EmployeeTable = ({employees}) => {
  return (
    <div>
        <div className="border rounded-3 overflow-auto">
<table className="table table-striped mb-0">
  <thead>
    <tr>
      <th>EMP ID</th>
      <th>Name</th>
      <th>Designation</th>
      <th>Salary</th>
    </tr>
  </thead>
  <tbody>
    {employees.map((emp) =>(
    <tr key={emp.id}>
      <th>{emp.id}</th>
      <td>{emp.name}</td>
      <td>{emp.designation}</td>
      <td>{emp.salary}</td>
    </tr>
))}
    
    
  </tbody>
</table>
</div>
    </div>
  )
}

export default EmployeeTable