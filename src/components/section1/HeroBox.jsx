import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const HeroBox = (props) => {
  return (
    <div className='h-[90vh] mt-5 flex justify-between py-10 px-10'>
        <LeftContent/>
        <RightContent users={props.users}/>
        
    </div>
  )
}

export default HeroBox