import './signup.css'
import { useState } from 'react'

function Login() {

  const [isLoggedIn, setIsLoggedIn] = useState(false)

  if(isLoggedIn){
    return (
      <div className="container">
        <div className="form-box">
          <h1>Dashboard</h1>

          <h2>Welcome Student</h2>

          <p>Name : Pravali</p>
          <p>Course : BCA</p>
          <p>Email : student@gmail.com</p>

          <button onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="form-box">
        <h1>Student Login</h1>

        <input type="email" placeholder="Enter Email" />

        <input type="password" placeholder="Enter Password" />

        <button onClick={() => setIsLoggedIn(true)}>
          Login
        </button>

        <p>Don't have account? Signup</p>
      </div>
    </div>
  )
}

export default Login