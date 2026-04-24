import React from 'react'
import UserGreeting from './UserGreeting'

const Header = ({username}) => {
  return (
    <div className=' flex items-center gap-6'>
        <button className=' hover:bg-blue-700 px-4 py-2 rounded'>
            Home
        </button>

        <button className=' hover:bg-blue-700 px-4 py-2 rounded'>
            About
        </button>

        <UserGreeting username={username}/>
    </div>
  )
}

export default Header