import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const[color ,setColor] = useState('white')
  return (
    <>
    <div className='w-full h-screen duration-200 bg-black' style={{backgroundColor :color}}>
      <div className='fixed flex flex-wrap justify-center bottom-12 py-2 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
          <button className='outline-none px-4 py-1 rounded-full shadow-lg text-black' 
          onClick={()=>setColor('red')} style={{backgroundColor:'red'}}>red</button>
          <button className='outline-none px-4 py-1 rounded-full shadow-lg text-black' 
         onClick={()=>setColor('green')} style={{backgroundColor :'green'}}>green</button>
          <button className='outline-none px-4 py-1 rounded-full shadow-lg text-black' 
         onClick={()=>setColor('pink')} style={{backgroundColor :'pink'}}>pink</button>
          <button className='outline-none px-4 py-1 rounded-full shadow-lg text-black' 
         onClick={()=>setColor('black')} style={{backgroundColor :'grey'}}>black</button>
          </div>
      </div>
    </div>
    </>
  )
}

export default App
