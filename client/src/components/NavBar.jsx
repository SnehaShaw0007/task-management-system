import React from 'react'
import { Link } from 'react-router-dom'
const NavBar = () => {
  return (
    <div>
        <h1>To-Do-List</h1>
        <Link to='/'>All tasks</Link>&nbsp;&nbsp;
        <Link to='/create-task'>Create task</Link>&nbsp;&nbsp;
    </div>
  )
}

export default NavBar