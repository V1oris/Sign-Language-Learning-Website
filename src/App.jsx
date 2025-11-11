import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import NavigationButton from './components/NavigationButton.jsx'
import Theory from './components/Theory.jsx'
import Learn from './components/Learn.jsx'
import About from './components/About.jsx'
import './App.css'

function App() {
  const [view, setView] = useState("theory");
  

  return (
    <>
      <div className="">
        <header className="flex items-center px-15 py-5 justify-between shadow-sm">
          <div className='flex items-center gap-2.5'>
            <img src="src/assets/logo.png" height="40" width="40" alt="logo" />
            <h1 className='font-normal text-xl text'>Learn Sign Language!</h1>
          </div>
          <div className='flex gap-5'>
          <nav className='flex flex-col items-center justify-center gap-2'>
            
            <ul className="flex gap-10 text-white font-bold">
              <li><NavigationButton func={() => setView("theory")}>Theory</NavigationButton></li>
              <li><NavigationButton func={() => setView("learn")}>Learn</NavigationButton></li>
              <li><NavigationButton func={() => setView("about")}>About</NavigationButton></li>
            </ul>
          </nav>
          <a href="https://github.com/V1oris"><img src="src/assets/github.png" height="40" width="40" alt="github" /></a>
          </div>
        </header>

        <View mode={view}/>
      </div>
      
    </>
  )
}

function View({mode}) {    
    if (mode === "theory") return <Theory/> 
    if (mode === "learn") return <Learn/>
    if (mode === "about") return <About/>
}

export default App
