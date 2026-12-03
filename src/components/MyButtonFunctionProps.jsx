import React from 'react'

const MyButtonFunctionProps = ({handleClick}) => {
  return (
    <div>
        <button className='btn btn-primary' onClick={handleClick}>Click ME

        </button>
    </div>
  )
}

export default MyButtonFunctionProps