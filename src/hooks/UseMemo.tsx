import React, { memo, useEffect, useMemo, useState } from 'react'

interface IProps {
  name:string
}

const UseMemo:React.FC<IProps> = ({name}) => {
  const [data,setData] = useState<number>(0)
  const [obj,setObj] = useState<{name:string}>({name:""})

  const memoHook = useMemo(()=>{
    return {name:"abcd"} 
  },[])

  return (
    <div>
      <div>useMemo hook props {`-->`} {name}</div>
      <div>
        {data}
        <button onClick={(e:React.MouseEvent<HTMLButtonElement>)=>{setData((prev)=>prev+1)}}>change state of data</button>
      </div>
      {memoHook.name}
    </div>
  )
}

export default UseMemo
