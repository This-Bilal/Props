import React from 'react'
import GrandChild from './GrandChild'

const Child = ({user}) => {
  return (
    <div className=' p-4 bg-green-100 rounded mt-4'>
        <h2>
            Child Components
        </h2>
        <GrandChild user={user}/>
    </div>
  )
}

export default Child