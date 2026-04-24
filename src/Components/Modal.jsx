import React from 'react'

const Modal = ({title, children, close}) => {
  return (
    <div className='fixed inset-0 bg-black/50 flex justify-center items-center'>
        <div className=' bg-white p-6 rounded-xl w-96'>
            <div className=' flex justify-between mb-4'>
                <h2 className=' font-bold text-xl'>
                    {title}
                </h2>

                <button className=' bg-red-300 px-2 rounded' onClick={close}>
                    X
                </button>
            </div>

            {children}

        </div>
    </div>
  )
}

export default Modal