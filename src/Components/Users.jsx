import React from 'react'
import PropTypes from 'prop-types'

const Users = ({name = "Zainab"}) => {
  return (
    <h1>{name}</h1>
  )
}

Users.PropTypes = {
    name: PropTypes.string
}

export default Users