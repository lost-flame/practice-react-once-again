import React, {useEffect, useRef, type RefObject} from 'react'
import UseRefChild from './UseRefChild';

export interface IProps{
    style: string;
    text?:string;
}

const UseRef:React.FC<IProps> = ({text,style}) => {
    const ref = useRef<HTMLInputElement>(null)

    useEffect(()=>{
        document.body.style.backgroundColor = style
        const input = ref.current;
        if(!input) return;

        const handleFocus = ()=>{
            input.style.backgroundColor = "lightblue";
        }

        const handleBlur = ()=>{
            input.style.backgroundColor = "white";
        }

        if(input){
            input.addEventListener('focus', handleFocus)
            input.addEventListener('blur', handleBlur)
        }
        
        return ()=>{
            input.removeEventListener('focus', handleFocus)
            input.removeEventListener('blur', handleBlur)
        }
    },[])

    console.log('parent')
  return (
    <div> 
        {text} <br />
      {/* <input ref={ref} type="text" name="rng" id="rng" placeholder='focus on it to change background color' size={35}/> */}
      <UseRefChild ref={ref} name="hello forward"></UseRefChild>   
    </div>
  )
}

export default UseRef
