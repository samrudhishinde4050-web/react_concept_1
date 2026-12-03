import React from 'react'

const ArrayListProps = ({technologies}) => {
  return (
    <div>
        <ul className='list-group'>
            {technologies.map((tech,index) =>(
                <li key={index}>
                    {tech}
                </li>
            ))}

        </ul>
    </div>
  )
}

export default ArrayListProps