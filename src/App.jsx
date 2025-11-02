import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0);

  const decreaseCount=()=>{
    if(count>0){
       setCount(count-1)
    }
   else{
    alert('Counter cannot go beyond 0')
   }

  }

  return (
    <>
      <h1>React Counter</h1>
      <div className='card'>
          <h3>{count}</h3>
          <div className='btn-group'>
            <button onClick={()=>setCount(count+1)}>+</button>
            <button  onClick={decreaseCount}>-</button>
            <button  onClick={()=>setCount(0)}>Reset</button>
          </div>
      </div>
    </>
  )
}

export default App
