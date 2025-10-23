import React from 'react'
import Card from './Card'

const RightContent = (props) => {
  console.log(props);
  
  return (
    <div id='right' className='flex gap-10 h-full w-[67%] flex-nowrap'>
        {props.users.map(function(elem,idx){
          return <Card key={idx} id={idx} img={elem.img} color={elem.color} tagline={elem.tagline} info={elem.info} />
          
        })}
    </div>
  )
}

export default RightContent