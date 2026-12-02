import React from 'react'

const ProgressBar = ({subject, color, percent}) => {
  return (
    <div className='mb-3'>
        <h5>{subject}</h5>
        <div className="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
  <div className={`progress-bar progress-bar-striped progress-bar-animated bg=${color}`} style={{width: `${percent}%`}}>{percent}%</div>
</div>
    </div>
  )
}

export default ProgressBar