// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
import { useState, type ReactNode } from 'react'
import UseCallback from './hooks/UseCallback'
import UseLayout from './hooks/UseLayout'
import UseMemo from './hooks/UseMemo'
import UseRef from './hooks/UseRef'

function App() {

  return (
    <>
      {/* <UseMemo name={"hello again"}></UseMemo> */}
      {/* <UseCallback obj={{name:"hello again with object this time"}}></UseCallback> */}
      {/* <UseLayout></UseLayout> */}
      {/* <UseRef></UseRef> */}
      <EnhanceComponent></EnhanceComponent>
    </>
  )
}

function bgcolor<T>(UseRef:React.ComponentType<T>) {
  return (props:T)=>{
    const [style,setStyle] = useState('lightblue')

    return <UseRef {...props} style={style}></UseRef>
  }
}

const EnhanceComponent = bgcolor(UseRef); 

export default App
