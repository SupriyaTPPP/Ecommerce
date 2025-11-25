import React, { useState } from 'react'

const Counter = () => {

    const [count, setCount]=useState(0)

    const plus=()=>{
        setCount(count+1)
    }

    const reset=()=>{
        setCount(0)
    }

    const minus=()=>{
        setCount(count-1)
    }
  
    return (
    <div>
       <h1>Mood:{count}</h1>
       <button onClick={plus}>+</button>
       <button onClick={reset}>Reset</button>
       <button onClick={minus}>-</button>
    </div>
  )
}

export default Counter
