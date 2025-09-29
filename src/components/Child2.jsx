import React from 'react'
import Child3 from './Child3'

function Child2() {
  return (
    <div  className='bg-blue-500 p-2'>
      <h1 className='text-2xl'>Child2</h1>
      <Child3/>
    </div>
  )
}

export default Child2;
