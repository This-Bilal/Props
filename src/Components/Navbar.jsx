import React from 'react'
import Header from './Header'

const Navbar = ({username}) => {
  return (
    <nav className=' bg-blue-600 text-white p-4'>
        <div className=' max-w-6xl mx-auto flex justify-between items-center'>
            <h1 className=' text-2xl font-bold'>MY WEBSITE</h1>

            <Header username={username}/>
        </div>
    </nav>
  )
}

export default Navbar