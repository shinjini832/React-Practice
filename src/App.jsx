import React from 'react'

import {Login, UserKey} from './UserComponent'

function App(){
 const callme=()=>
  {
    alert("function called")
  }
  const fruit=(name)=>
  {
    alert(name)
  }
  return (
   <div>
    <h1>First Component {sum()}</h1>
    <Fruits />
    <Login />
    <h1>{UserKey}</h1>
    <button onClick={callme}>Click</button>
    <button onClick={()=>fruit("apple")}>Apple</button>
    <button onClick={()=>fruit("banana")}>Banana</button>
   </div>
  )
}
function Fruits()
{
  return(
    <h1>Apple</h1>
  )
}
function sum()
{
  return 10+10;
}

export default App
