import React from 'react'

const Third = () => {
    const thirdFn = ()=>{
        document.body.style.background = "yellow"
    }
  return (
    <button onClick={thirdFn}>Third</button>
  )
}

export default Third