import React from 'react'

const ProfileCard = ({user}) => {
  return (
    <div className='p-5 bg-white shadow rounded-lg '>
        <h1 className='text-xl font-bold'>
            {user.name}
        </h1>
        <p>{user.role}</p>
        <p>{user.country}</p>
    </div>
  )
}

export default ProfileCard