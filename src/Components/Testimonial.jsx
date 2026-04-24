import React from 'react'

const Testimonial = ({name, message}) => {
  return (
    <div className='p-4 bg-white rounded shadow'>
        <h2 className='font-bold'>{name}</h2>
        <p>{message}</p>
    </div>
  )
}

export default Testimonial