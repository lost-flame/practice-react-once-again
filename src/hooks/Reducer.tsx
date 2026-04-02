export const initialState: {data:number} = {
    data: 10
}

type ActionType = 
    | {type: 'increase'; value: number}
    | {type: 'decrease'}

export const reducer = (state:{data:number},action:ActionType )=>{
    switch(action.type){
        case 'increase': {
            return {...state,data: action.value}
        }
        case 'decrease': {
            return {...state,data:state.data - 1}
        }
        default:{
            return {...state}
        }
    }
}

