import './App.css';
import {useState} from 'react';

function App() {
  let [counter, setCounter] = useState(0)

  //let counter = 0;

  const addValue =() =>{
    setCounter(++counter)
    console.log("Value added!", counter);
  }

  const decreaseValue = () => {
    if(counter == 0 ){
      setCounter(0)
    }else{
      setCounter(--counter)
      console.log("Value Decrased!", counter);
    }
    
  }
    
  
  return (
    <>
      <h1>Chai aur React</h1>
      <h2>Counter value: {counter}</h2>

      <button onClick={addValue}>Add Value</button>
      <br />
      <button onClick ={decreaseValue}>Decrease Value</button>
    </>
  )
}

export default App
