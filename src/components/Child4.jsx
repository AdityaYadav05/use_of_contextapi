import { subjectContext } from '../ContextApi/CreateContext'
import { useContext } from "react"

function Child4() {
    const subject = useContext(subjectContext)
  return (
    <div className='bg-yellow-500'>
    <h1 className='text-2xl p-2'>child4 : {subject}</h1>
    </div>
  )
}

export default Child4
