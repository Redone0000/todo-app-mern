import React from 'react'
import { Route, Routes } from 'react-router'
import Landing from './pages/Landing/Landing'
import Register from './pages/Auth/Register'
import Login from './pages/Auth/Login'
import TodoList from './pages/Todo/TodoList'
import './App.css'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Landing />}/>
        <Route path='/register' element={<Register />}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/to-do-list' element={<TodoList />}/>
      </Routes>
    </div>
  )
}

export default App