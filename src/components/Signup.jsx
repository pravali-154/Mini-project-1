import './signup.css'
import { useState } from 'react'
import Login from './Login'

function Signup() {

  const [showLogin, setShowLogin] = useState(false)

  if(showLogin){
    return <Login />
  }

  return (
    <div className="container">
      <div className="form-box">

        <h1 className="title">Student Signup</h1>

        <input type="text" placeholder="Full Name" />

        <input type="text" placeholder="Roll Number" />

        <input type="text" placeholder="Course" />

        <input type="email" placeholder="Email Address" />

        <input type="password" placeholder="Password" />

        <button onClick={() => setShowLogin(true)}>
          Create Account
        </button>

        <p className="bottom-text">
          Already have an account? Login
        </p>

      </div>
    </div>
  )
}

export default Signup