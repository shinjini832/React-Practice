import React from 'react'
import { useState } from 'react'
import Counter from './Counter'


function App(){
 const [fruit,setFruit]=useState("Apple")
 function handleFruit()
 {
  setFruit("Banana")
 }
 return(
  <div>
  <h1>{fruit}</h1>
  <button onClick={handleFruit}>Click</button>
  <Counter />
  </div>
 )
}

export default App
