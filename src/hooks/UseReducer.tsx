import React, { useReducer } from 'react'
import { initialState, reducer } from './Reducer'
import { MyContext } from './context/ContextApi'

const UseReducer:React.FC = () => {
    const [state,dispatch] = useReducer(reducer,initialState)
    const obj = MyContext()
    console.log(obj)
  return (
    <div>
      data: {state.data}

      <button onClick={()=>{dispatch({type:'increase', value: state.data + 1000})}}>increase data</button>
      <button onClick={()=>{dispatch({type:'decrease'})}}>decrease data</button>
    </div>
  )
}

export default UseReducer
