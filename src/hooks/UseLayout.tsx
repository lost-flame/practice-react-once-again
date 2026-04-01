import React, { useEffect, useLayoutEffect } from 'react'

interface IProps{
  pass: React.ReactNode
}
const UseLayout:React.FC<IProps> = ({pass}) => {

    useEffect(()=>{
        console.log("useeffect")
    },[])
    
    useLayoutEffect(()=>{
        const val = new Date().getTime()
        document.body.style.backgroundColor = "khaki"
        console.log("uselayouteffect")
    },[])

    console.log("uselayout component")
  return (
    <div>
        {pass}
    </div>
  )
}

export default UseLayout
