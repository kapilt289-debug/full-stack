import { useState, useEffect } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

function App() {
  const [message, setMessage] = useState("")


  useEffect( ()=> {
    fetch("http://localhost:3000/api/message")
    .then((res) => res.json())
    .then((data) => setMessage(data.message))
    .catch((error) =>{
      console.error("Error fetching message", error)
    })
  },[])
  return (
    <>
      <h2>welcome to my docker application frontend</h2>

      <h3>data {message}</h3>
    </>
  )
}

export default App
