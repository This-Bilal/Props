import React from 'react'

const StudentCard = (props) => {
  return (
    <div className='p-4 bg-blue-100 rounded-lg shadow'>
        <h1 className='text-xl font-bold'>
            {props.name}
        </h1>
    </div>
  )
}

export default StudentCard