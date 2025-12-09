import React, { useReducer } from 'react'

// syntax of usereducer 
// const[state,dispatch] = useReducer(reducer,initialstate)

function cartReducer(state,action){
    switch(action.type){
        case "ADD_ITEM":
            return[...state,action.payload];
        case "REMOVE_ITEM":
            return state.filter((item)=> item.id !== action.payload);
        case "INCREASE_QTY":
            return state.map((item)=>
            item.id === action.payload ? {...item, qty:item.qty+1} : item);
        case "DECREASE_QUANTITY":
            return state.map((item)=>item.id === action.payload ?{item, qty: item.qty-1}:item)
        default: 
        return state;
    }
    
}
function Usereducer() {
const [cart,dispatch] = useReducer(cartReducer,[]);


return(
    <div>
     <h1>shopping cart</h1>
    <button onClick={()=>dispatch({
        type:"ADD_ITEM",
        payload:{id:1,name:Mobile,qty:1}
    })}>
        Add Mobile
    </button>

    <h3>cart items:</h3>
    {cart.map((item)=>(
        <div key={item.id}>
            <p>
                {item.name} - qty: {item.qty}
            </p>
            <button onClick={()=> dispatch({type:"INCREASE_QTY",payload: item.id})}>
                +
            </button>
            <button onClick={()=> dispatch({type: "DECREASE_QUANTITY",payload: item.id})}>
                -
            </button>
            <button onClick={()=> dispatch({type:"REMOVE_ITEM",payload: item.id})}>
                Remove
            </button>
        </div>
    ))}

    </div>
)
 
}

export default Usereducer