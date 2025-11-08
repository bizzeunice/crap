import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home.jsx'


function App() {
  // const [count, setCount] = useState(0)
  // const Hello="Welcome to Eunice App"
  // const para="The date of EUnice app this is the website that we are building that made sense"


  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}/>
      
    </Routes>
    {/* <Header Title="Eunice App"/>
    <h1>{Hello}</h1>
    <p>{para}</p>
    <Footer></Footer> */}

    </>
  )
}

export default App
