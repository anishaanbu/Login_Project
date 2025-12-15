import React , { useState } from "react";


function Counter(){
    const [count, setCount] = useState(0)

    return(
        <div>
            <h2>Increased Count Value : {count}</h2>

            <button onClick={()=> setCount(prev => prev + 1)}>Increase</button>
        </div>
    )

}
export default Counter