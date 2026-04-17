import React from 'react'

const FuntionalBtn = ({text, handleClick}) => {
  return (
    <button
    onClick={handleClick}
    className='px-4 py-2 bg-blue-500 text-white rounded'
    >
        {text}
    </button>
  )
}

export default FuntionalBtn