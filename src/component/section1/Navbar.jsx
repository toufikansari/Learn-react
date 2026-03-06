import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-4 px-8'>
        <h4 className=' uppercase bg-black text-white px-6 py-2 rounded-full'>Target Audince</h4>
        <button className='bg-gray-300 px-6 py-2 uppercase rounded-full tracking-wider text-sm'>Digital Banking System</button>
    </div>
  )
}

export default Navbar