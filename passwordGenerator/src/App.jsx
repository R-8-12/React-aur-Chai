

import { useState, useCallback, useEffect } from 'react'
import './index.css'

function App() {
 const [length, setLength] = useState(8)
 const [numAllowed, setnumAllowed] = useState(false)
 const [charAllowed, setcharAllowed] = useState(false)
 const [password, setPassword] = useState("")

  
 const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numAllowed) str +="0123456789"
    if(charAllowed) str +="!@#$%^&*()_+=[]{}`~"

    for(let i=1;i<=length;i++){
      let char = Math.floor(Math.random()*str.length+1)
      pass += str.charAt(char)
    }

    setPassword(pass)

 }, [length, numAllowed, charAllowed, setPassword])

 useEffect(()=>{
    passwordGenerator()
 },[length, numAllowed, charAllowed, passwordGenerator])

  return (
    <>
      

      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800'>
        <h1 className='text-4xl text-white text-center py-2 my-8'>Password Generator</h1>

        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input type="text"
          value={password}
          className='outline-none w-full py-1 px-3 bg-white'
          placeholder="Password"
          readOnly/>
          
          <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
        </div>

          <div className='flex text-sm gap-x-2 my-4'>
            <div className='flex items-center gap-x-1'>
              <input type="range" min={8} max={100} value={length} 
              className='cursor-pointer'
              onChange={(e)=>{setLength(e.target.value)}}
              />
              <label>Length ={length}</label>
            </div>

            <div className='flex items-center gap-x-1'>

            <input
            type="checkbox"
            defaultChecked={numAllowed}
            id="numberInput"
            onChange={()=>{
              setnumAllowed((prev) => !prev)
            }}/>

            <label htmlFor='numberInput'>Numbers</label>
            </div>


            <div className='flex items-center gap-x-1 my-5'>
              <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="charInput"
              onChange={()=>{
                setcharAllowed((prev) => !prev)
              }}/>
              
              <label htmlFor='charInput'>Characters</label>
            </div>


          </div>
      </div>
    </>
  )
}

export default App
