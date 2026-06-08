import { useState } from "react";

const Counter=()=>
{
    const [count,setCount]=useState(0);
    const [rcounter,setRcounter]=useState(10);
    
    return (<div>
        <h1>Counter:{count}</h1>
        <button onClick={()=>setCount(count+1)}>Update Counter</button>
        <h1>Reverse Counter:{rcounter}</h1>
        <button onClick={()=>setRcounter(rcounter-1)}>Reverse Count</button>
        </div>
    )
}
export default Counter;