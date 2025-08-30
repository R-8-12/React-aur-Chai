import { useState } from 'react'

function App() {
  const [color, setColor] = useState("black")

  return (
    <>
      <div className="w-full h-screen duration-200"
      style = {{backgroundColor: color}}
      >
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 ">
          <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-xl">
            <button className="outline-none px-4 py-1 rounded-xl bg-violet-950 text-amber-50" 
            onClick={() => setColor("violet")}
            >Violet</button>
            <button className="outline-none px-4 py-1 rounded-xl bg-indigo-700 text-amber-50" 
            onClick={() => setColor("indigo")}
            >Indigo</button>
            <button className="outline-none px-4 py-1 rounded-xl bg-blue-500 text-amber-50" 
            onClick={() => setColor("blue")}
            >Blue</button>
            <button className="outline-none px-4 py-1 rounded-xl bg-green-600 text-amber-50" 
            onClick={() => setColor("green")}
            >Green</button>
            <button className="outline-none px-4 py-1 rounded-xl bg-yellow-500 text-amber-50" 
            onClick={() => setColor("yellow")}
            >Yellow</button>
            <button className="outline-none px-4 py-1 rounded-xl bg-orange-500 text-amber-50" 
            onClick={() => setColor("orange")}
            >Orange</button>
            <button className="outline-none px-4 py-1 rounded-xl bg-red-500 text-amber-50" 
            onClick={() => setColor("red")}
            >Red</button>
          </div>
        </div>

      </div>
    </>
  )
}

export default App
