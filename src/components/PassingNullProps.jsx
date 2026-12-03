import React from 'react'

const PassingNullProps = ({name}) => {
  return (
    <div>
        <div className='card'>
            <h4>{name === null ? "Name not Avalible" : name}</h4>

        </div>
    </div>
  )
}

export default PassingNullProps