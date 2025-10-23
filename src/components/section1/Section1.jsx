import React from 'react'
import Navbar from './Navbar'
import HeroBox from './HeroBox'

const Section1 = (props) => {
  
  
  return (
    <div className='h-screen w-full  px-10 py-6'>
        <Navbar/>
        <HeroBox users={props.users}/>
    </div>
  )
}

export default Section1