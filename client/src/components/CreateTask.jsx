import React from 'react'
import { Form } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const CreateTask = () => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    try {
      e.preventDefault()
      await axios.post('http://localhost:9090/api/tasks', { title, description })
      setTitle("")
      setDescription("")
      setMessage("Task Created.....")
      setError("")
      navigate('/')
    }
    catch (error) {
      setError(error.message)
      console.log(`Error: ${error.message}`)
    }
  }
  return (
    <div>
      <h1>Create Task</h1>
      <form onSubmit={handleSubmit}> 
        <label>Title: </label>
        <input type="text"
          value={title}
          placeholder='Write a title'
          required
          onChange={(e) => setTitle(e.target.value)}
        /><br /> <br />
        <label>Description: </label>
        <textarea
          value={description}
          placeholder='Write a description for your title'
          required
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
        <br /> <br />
        <button type='submit'>Submit</button>
      </form>
      {message && <p>{message}</p>}
      {error &&<p>{error}</p>}
    </div>
  )
}

export default CreateTask