import React from 'react'
import {useState,useEffect} from 'react'
import axios from 'axios'
import { useParams, useNavigate, Link} from 'react-router-dom'
const TaskDetails = () => {
  const [task,setTask]=useState([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(null)
  const {id}=useParams()
  const navigate = useNavigate()
  useEffect(() =>{
    setTimeout(() =>{
      axios.get(`http://localhost:9090/api/tasks/${id}`)
      .then(response =>{
        setTask(response.data)
        setLoading(false)
        setError("")
      })
      .catch(error =>{
        setLoading(false)
        setError(error.message)
        console.log(`Error:${error.message}`)
      })
    },[2000])
  },[])
  const handleDelete = async() =>{
    try{
    await axios.delete(`http://localhost:9090/api/tasks/${id}`)
    navigate('/')
  }catch(error){
    console.log(error.message)
    setError(error.message)
  }
}
  return (
    <div>
        <h1>Task Details</h1>
        {loading && <p>loading...</p>}
        {error && <p>{error}</p>}
        {!loading && !error &&
          <div>
            <h3>Task Title:{task.title}</h3>
            <h4>Task Description: {task.description}</h4>
            <button>
              <Link to={`/update-task/${task.id}`}>Update Task</Link>
              </button>&nbsp;&nbsp;
              <button onClick={handleDelete}>Delete Task</button>
          </div>
        }
    </div>
  )
}

export default TaskDetails