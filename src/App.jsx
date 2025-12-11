import { useState } from 'react'
import './App.css'
import Num from './Num'
import Btn from './Btn'

function App() {
  const [num, setNum] = useState(0);
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  return (
    <div>
      <Btn  setNum={setNum} num={num}/>
      <Num num={num}/>

      <input type="number" className="num1" value={num1} onChange={(e) => setNum1(Number(e.target.value))} />
      <input type="number" className="num2" value={num2} onChange={(e) => setNum2(Number(e.target.value))} />
      <button onClick={() => setNum(num1 - num2)}>-</button>      
      <button onClick={() => setNum(num1 + num2)}>+</button>
      <button onClick={() => setNum(num1 * num2)}>*</button>
      <button onClick={() => setNum(num1 / num2)}>/</button> 
      <h1>{num}</h1>
    </div>
  )
}

export default App
