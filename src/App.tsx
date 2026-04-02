// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
import { useState, type ReactNode } from 'react'
import UseCallback from './hooks/UseCallback'
import UseLayout from './hooks/UseLayout'
import UseMemo from './hooks/UseMemo'
import UseRef, { type IProps } from './hooks/UseRef'
import UseReducer from './hooks/UseReducer'
import ContextProvider from './hooks/context/ContextApi'

function App() {

  return (
    <>
      {/* <UseMemo name={"hello again"}></UseMemo> */}
      {/* <UseCallback obj={{name:"hello again with object this time"}}></UseCallback> */}
      {/* <UseLayout pass={<Normal text='hmmm'/>}></UseLayout> */}
      {/* <UseRef></UseRef> */}
      {/* <EnhanceComponent text='hmm'></EnhanceComponent> */}
      <ContextProvider>
        <UseReducer></UseReducer>
      </ContextProvider>
    </>
  )
}

function Normal({text}:{text: string}){
  console.log('normal component')
  return (
    <div>
      {text} <br />
      normal component
    </div>
  )
}

type InjectedProps = {
  style:string;
  setStyle: ()=>void;
}

function bgcolor<T extends IProps>(UseRef:React.ComponentType<T>) {
  return (props:Omit<T, keyof InjectedProps>)=>{
    const [style,setStyle] = useState('lightblue')

    return <UseRef {...(props as T)} style={style}></UseRef>
  }
}

// High Order Component --> bgcolor
const EnhanceComponent = bgcolor(UseRef); 

export default App
