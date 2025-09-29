import React from 'react'
import Child2 from './Child2';

function Child1() {
  return (
    <div  className='bg-green-500 p-2'>
      <h1 className='text-2xl'>Child1</h1>
      <Child2></Child2>
    </div>
  )
}

export default Child1;
