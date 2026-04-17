import React from 'react'

const ProductCard = (props) => {
  return (
    <div className='p-5 bg-white shadow rounded-lg'>
        <h2 className='text-2xl font-bold'>
            {props.name}
        </h2>

        <p className='text-gray-600'>

            ${props.price}

        </p>
    </div>
  )
}

export default ProductCard