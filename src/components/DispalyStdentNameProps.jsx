import React from 'react'

const DispalyStdentNameProps = ({name,showDetails}) => {
  return (
    <div>
        <div className="card">
            <h4>{name}</h4>
            <button className='btn btn-success' onClick={()=> showDetails(name)}>View Deatils</button>

        </div>
    </div>
  )
}

export default DispalyStdentNameProps