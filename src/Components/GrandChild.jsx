import React from 'react'

const GrandChild = ({user}) => {
  return (
    <div className=' p-4 bg-yellow-100 rounded mt-4'>
        <h2>GrandChild Components</h2>
        <p>Hello {user}</p>
    </div>
  )
}

export default GrandChild