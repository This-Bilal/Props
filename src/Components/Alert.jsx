import React from 'react'

const Alert = ({success}) => {
  return (
    <div className={
        success ? "bg-green-200 p-4 rounded" : "bg-red-200 p-4 rounded"
    }>

    {success ? "Success!" : "Failed!"}

    </div>
  )
}

export default Alert