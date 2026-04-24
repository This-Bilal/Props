import React from 'react'
import PropTypes from "prop-types";

const User = ({name, age}) => {
  return (
    <div className='p-4 bg-blue-100 rounded'>
        <h1>{name}</h1>
        <p>{age}</p>
    </div>
  )
}

User.PropTypes = {
    name: PropTypes.string.isRequired,
    age(props, propName, componentName) {
        if (props[propName] < 18) {
            return new Error (`${componentName}: Age must be 18+`)
        }
    }
}

export default User