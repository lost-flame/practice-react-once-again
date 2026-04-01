import React, { useCallback, useState } from 'react'
import UseCallbackChild from './UseCallbackChild'

interface IProps{
    obj:{
        name:string
    }
}

const UseCallback:React.FC<IProps> = ({obj}) => {
    const [data,setData] = useState<number>(1)
    const [check,setCheck] = useState<number>(11)

    const fun = useCallback(()=>{
        console.log('parent to child ()')
    },[])

    console.log("parent component")

  return (
    <div>
      {obj.name} <br /> 
      <button onClick={(e:React.MouseEvent<HTMLButtonElement>)=>{
        setData((prev)=>prev+1)
      }}>change data</button>  
      <button onClick={(e:React.MouseEvent<HTMLButtonElement>)=>{
        setCheck((prev)=>prev+1)
      }}>change data</button>  
      <br /> parent: {data}
      <UseCallbackChild val={check} fun={fun}></UseCallbackChild>
    </div>
  )
}

export default UseCallback
