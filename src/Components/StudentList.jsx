import React from 'react'

const StudentList = ({students}) => {
  return (
    <div className='p-6 bg-white shadow roundedlg '>
        <h1 className='text-2xl font-bold mb-4'>Student List</h1>

        <ul className='space-y-3'>
            {students.map((student, index) => (
                <li 
                key={index}
                className='p-4 bg-blue-50 rounded-lg justify-center flex gap-5'
                > 
                    <span className='font-medium'>
                        {student.name}
                    </span>

                    <span className='text-gray-600'>
                        {student.grade}
                    </span>

                    <span className='text-blue-700'>
                        {student.class}
                    </span>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default StudentList