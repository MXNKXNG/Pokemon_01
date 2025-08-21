import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="w-screen h-screen bg-[lightgray] flex flex-col justify-center items-center">
      <CountView count={count} />
      <PlusButton count={count} setCount={setCount} />
      <MinusButton count={count} setCount={setCount} />
      <ResetButton count={count} setCount={setCount} />
      <Range count={count} setCount={setCount} />
    </div>
  )
}

export default App


const CountView = ({ count }) => {
  return (
    <div className={`${count >= 500 ? "text-purple-500": count >= 50 ? "text-blue-500" : count >= 5 ? "text-green-500" : count <= -500 ? "text-yellow-500" : count <= -50 ? "text-orange-500" : count <= -5 ? "text-red-500" : "text-black"} text-5xl m-10 border w-30 h-20 rounded-2xl flex justify-center items-center`}>
      {count}
    </div>
  )
}

const Range = ({ count, setCount }) => {
  return (
    <input className='m-5 w-64'
      min={-500} max={500} 
      type="range" 
      value={count} 
      onChange={(e) => {
        setCount(e.target.value)
      }}
    />
  )
}


const ResetButton = ({ setCount }) => {
  return (
    <div className='w-64 m-2'>
      <button className="bg-white w-full h-10 rounded-2xl"
        onClick={() => {setCount(0)}}>RESET</button>
    </div>
  )
}


const PlusButton = ({ count, setCount }) => {
  return (
    <div className='flex justify-between items-center w-64 m-2'>
      <button className="bg-blue-400 w-20 h-10 rounded-2xl" 
        onClick={() => {setCount(count + 1)}}>
        + 1
      </button>
      <button className="bg-blue-400 w-20 h-10 rounded-2xl" 
        onClick={() => {setCount(count + 10)}}>
        + 10
      </button>
      <button className="bg-blue-400 w-20 h-10 rounded-2xl" 
        onClick={() => {setCount(count + 100)}}>
        + 100
      </button>
    </div>
  )
}

const MinusButton = ({ count, setCount }) => {
  return (
    <div className='flex justify-between items-center w-64 m-2'>
      <button className="bg-red-400 w-20 h-10 rounded-2xl" 
        onClick={() => {setCount(count - 1)}}>
        - 1
      </button>
      <button className="bg-red-400 w-20 h-10 rounded-2xl" 
        onClick={() => {setCount(count - 10)}}>
        - 10
      </button>
      <button className="bg-red-400 w-20 h-10 rounded-2xl" 
        onClick={() => {setCount(count - 100)}}>
        - 100
      </button>
    </div>
  )
}