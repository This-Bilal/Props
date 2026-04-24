import React from 'react'

const UserGreeting = ({username}) => {
  return (
    <div className=' flex items-center gap-3'>
        <span className='text-lg'>
            👏👏👏
        </span>
        <h2 className=' font-medium'>Hello, {username}!</h2>
    </div>
  )
}

export default UserGreeting