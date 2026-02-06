import { useState } from 'react'
import './App.css'
import Header from './Header/Header'
import Task from './Task/Task'

function App() {

  const [filter, setFilter] = useState("All")

  return (
      <div className='App'>
        <Header filter = {filter} setFilter = {setFilter} />
        <Task filter = {filter}/>
      </div>

  )
}

export default App
