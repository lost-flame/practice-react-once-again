import React, { forwardRef, type Ref} from 'react'

interface IProps{
    name?: string;
}

const UseRefChild = forwardRef<HTMLInputElement,IProps>(({name},ref) => {
    console.log('child')
  return (
    <div> {name} <br />
      <input ref={ref} type="text" name="rng" id="rng" placeholder='focus on it to change background color' size={35}/>
    </div>
  )
})

export default UseRefChild
