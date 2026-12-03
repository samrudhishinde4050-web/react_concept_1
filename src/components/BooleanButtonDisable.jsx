import React from 'react'

const BooleanButtonDisable = ({isDisabled}) => {
  return (
    <div>
        <button className='btn btn-warnig' disabled={isDisabled}>Submit</button>
    </div>
  )
}

export default BooleanButtonDisable