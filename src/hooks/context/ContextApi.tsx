import { createContext, useContext, useState } from "react";

type Context = {
    text:string;
    setText: (a:string)=>void
}

const CreateContext = createContext<Context | null>(null);

const ContextProvider:React.FC<{children: React.ReactNode}> = ({children})=>{
    const[text,setText] = useState<string>('hmmm');

    return(
        <CreateContext.Provider value={{text,setText}}>
            {children}
        </CreateContext.Provider>
    )
}

export const MyContext = ()=>{
    const context = useContext(CreateContext)

    if(context === null){
        return 'out of scope'
    }

    return context
}

export default ContextProvider