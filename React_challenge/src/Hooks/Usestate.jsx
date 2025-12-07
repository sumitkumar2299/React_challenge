import React from 'react'
import { useState } from 'react'


function Usestate() {
  const [like, setLike] = useState(0);
  return (
    <>
    <h1>👍:{like}</h1>
    <button onClick={() =>setLike(like+1)}>
        click here to like
    </button>

    <button  onClick={()=> setLike(like-1)}>
        click here to dislike 
    </button>

    </>
  )
}

export default Usestate