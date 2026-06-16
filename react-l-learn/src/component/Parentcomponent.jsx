import React from 'react'
import Childcomponent from './Childcomponent'

const Parentcomponent = () => {
  return (
   <>
   <h1>parent comp</h1>
   <Childcomponent name="kishore" dept="CSE"></Childcomponent>
   </>
   
  )
}

export default Parentcomponent