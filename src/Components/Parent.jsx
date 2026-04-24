import React from 'react'
import Child from './Child'

const Parent = ({user}) => {
  return (
    <div className='p-4 bg-blue-100 rounded'>
        <h2>Parent Components</h2>
        <Child user={user}/>
    </div>
  )
}

export default Parent