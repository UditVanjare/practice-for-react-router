import React from 'react'
import { useParams } from 'react-router-dom'
function Users() {
    const {userid} =useParams()
  return (
    <div className=' text-center bg-gray-600 text-white p-4 text-3xl'>users : {userid}</div>

  )
}

export default Users