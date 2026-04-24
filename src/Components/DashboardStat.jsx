import React from 'react'

const DashboardStat = ({title, value, icon}) => {
  return (
    <div className='p-5 bg-blue-200 shadow rounded-xl flex justify-between'>
        <div>
            <p className='text-gray-700'>{title}</p>
            <h2 className='text-3xl font-bold'>{value}</h2>
        </div>

        <div className='text-4xl'>
            {icon}
        </div>
    </div>
  )
}

export default DashboardStat