import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [reasons, setReasons] = useState([
    'Component-based architecture',
    'Virtual DOM for fast rendering',
    'Hooks for state management',
    'Large ecosystem and community'
  ])

  const addReason = () => {
    const newReasons = [
      'Declarative UI',
      'Reusability',
      'JSX syntax',
      'One-way data flow'
    ]
    const randomReason = newReasons[Math.floor(Math.random() * newReasons.length)]
    setReasons([...reasons, randomReason])
  }

  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>How Cool is Coding in React?</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          Clicks: {count}
        </button>
        <p>Interactive state example!</p>
      </div>
      <div className="reasons">
        <h2>Why React is Cool:</h2>
        <ul>
          {reasons.map((reason, index) => (
            <li key={index}>{reason}</li>
          ))}
        </ul>
        <button onClick={addReason}>Add a Cool Reason</button>
      </div>
      <p className="read-the-docs">
        Built with React - fast, flexible, and fun!
      </p>
    </>
  )
}

export default App
