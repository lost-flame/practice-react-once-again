import React, { useEffect, useLayoutEffect } from 'react'

const UseLayout:React.FC = () => {

    useEffect(()=>{
        console.log("useeffect")
    },[])
    
    useLayoutEffect(()=>{
        const val = new Date().getTime()
        document.body.style.backgroundColor = "blue"
        console.log("layout")
    },[])
    
  return (
    <div>
      
    </div>
  )
}

export default UseLayout
