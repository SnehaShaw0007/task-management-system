import React from 'react'
import axios from 'axios'
import { useState,useEffect} from 'react'
import { Link } from 'react-router-dom'
const AllTasks = () => {
  const [tasks,setTasks]=useState([])
  const [error,setError]=useState(null)
  const [loading,setLoading]=useState(true)
  useEffect(() =>{
    setTimeout(() => {
      axios.get('http://localhost:9090/api/tasks')
      .then(response => {
        setTasks(response.data)
        setLoading(false)
        setError("")
      })
      .catch(error =>{
        setError(error.message)
        setLoading(false)
        console.log(`Error: ${error.message}`)
      })
    },2000)
  },[])
  return (
    <div>
        <h1>All Tasks</h1>
        {loading && <p>loading...</p>}
        {error && <p>{error}</p>}
        {!loading && !error && (
          <div>
            {tasks.length === 0 ? (
              <p>No Tasks Available</p>
            ):(
              <ul>
                {tasks.map((task) =>(
                  <li key="id">
                    <Link to={`/task-details/${task.id}`}>Task Title: {task.title} - Click here to see details</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
    </div>
  )
}

export default AllTasks