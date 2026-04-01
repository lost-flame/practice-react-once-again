import React from 'react'

interface IProps{
    val:number;
    fun: ()=>void;
}
 
const UseCallbackChild:React.FC<IProps> = ({val,fun}) => {
    console.log("child component")
  return (
    <div>
      <button onClick={()=>fun()}>call fun</button>
      child: {val} <br />
    </div>
  )
}

export default React.memo(UseCallbackChild)
