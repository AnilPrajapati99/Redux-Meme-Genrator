import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between p-4 text-2xl font-medium items-center border-b-1'>
   
   <Link to='/'>
   <h2>Meadia Search</h2>
   </Link>
   
    <Link to='/collection'>
        
        <button className='bg-blue-700 px-2 py-3 cursor-pointer rounded'>Collection</button>
       
    </Link>
    </div>
  )
}

export default Navbar