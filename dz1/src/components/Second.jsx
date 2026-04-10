import React from 'react'

const Second = () => {
    const secondFn =()=>{
        alert("Second")
    }
  return (
    <button onClick={secondFn}>Second</button>
  )
}

export default Second