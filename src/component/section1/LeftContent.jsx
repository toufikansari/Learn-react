import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Headingtext from './Headingtext'
import Arrowtext from './Arrowtext'

const LeftContent = () => {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between '>
        <Headingtext/>
        <Arrowtext/>
    </div>
  )
}

export default LeftContent