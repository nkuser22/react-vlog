import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import User from './User.jsx'
import State from './State.jsx'
import Toggle from './Toggle.jsx'
import Props from './Props.jsx'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>

       <h1>Count Value : {count} Welcome to React</h1>
       <User />
       <State />
       <Toggle />
       <Props name="Naresh Kumar Saini"  age="21"  mobile="1234567890"/>

       <button onClick={() => setCount(count + 1)}>
         Increment
       </button>
     
    </>
  )
}

export default App
