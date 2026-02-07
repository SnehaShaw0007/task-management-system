import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AllTasks from './components/AllTasks'
import CreateTask from './components/CreateTask'
import ErrorPage from './components/ErrorPage'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import TaskDetails from './components/TaskDetails'
import UpdateTask from './components/UpdateTask'


const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<AllTasks />} />
        <Route path='/create-task' element={<CreateTask />} />
        <Route path='/update-task/:id' element={<UpdateTask />} />
        <Route path='/error-page' element={<ErrorPage />} />
        <Route path='/task-details/:id' element={<TaskDetails />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App