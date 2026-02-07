import React from 'react'
import {useState,useEffect} from 'react'
import {useParams, useNavigate} from 'react-router-dom'
import axios from 'axios'
const UpdateTask = () => {
  const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [message, setMessage] = useState("")
    const [error, setError] = useState(null)
    const navigate = useNavigate()
    const {id}=useParams()
    useEffect(() =>{
      const fetchTask=async()=>{
        try{
       const response = await axios.get(`http://localhost:9090/api/tasks/${id}`)
       setTitle(response.data.title)
       setDescription(response.data.description)
       setError("")
      }catch(error){
        console.log(`Error: ${error.message}`)
        setError("")
      }

      }
    },[])
    const handleUpdate = async(e) =>{
      e.preventDefault()
      try{
        await axios.put(`http://localhost:9090/api/tasks/${id}`,
        {title, description})
        setTitle("")
        setDescription("")
        setMessage("Task updated...")
        setError("")
        navigate('/')
      }catch(error){
        setError(error.message)
        console.log(`Error: ${error.message}`)
      }
    }

  return (
    <div>
        <form onSubmit={handleUpdate}> 
        <label>Title: </label>
        <input type="text"
          value={title}
          placeholder='Update Title'
          required
          onChange={(e) => setTitle(e.target.value)}
        /><br /> <br />
        <label>Description: </label>
        <textarea
          value={description}
          placeholder='Update description'
          required
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
        <br /> <br />
        <button type='submit'>Update</button>
      </form>
      {message && <p>{message}</p>}
      {error &&<p>{error}</p>}
    </div>
  )
}

export default UpdateTask