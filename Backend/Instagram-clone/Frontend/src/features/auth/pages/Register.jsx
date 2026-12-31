import { useEffect, useState } from 'react'
import '../styles/form.scss'
import axios from 'axios'
import { register } from '../services/auth.api'
import { useAuth } from '../hooks/useAuth'
import { Link, useNavigate } from 'react-router-dom'

const Register = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [bio, setBio] = useState('')
  const [password, setPassword] = useState('')
  const [profilePic, setProfilePic] = useState('')

  const {registerHandler , loading , user} = useAuth();

  const navigate = useNavigate();
  
  if(loading){
    return <h1>Loading registering......</h1>
  }

  async function submitHandler(e) {
    e.preventDefault();

    await registerHandler( {
      "username" : username,
      "email" : email,
      "password" : password ,
      "bio" : bio,
      "profile_pic" : profilePic,
    }).then(()=>{
      navigate("/feed");
    })

    setUsername("");
    setBio("");
    setEmail("");
    setPassword("");
    setProfilePic("");
  }

  return (
    <div className="auth-page">
        
      <form
        className="auth-form"
        onSubmit={(e) => submitHandler(e)}
      >
        <h2>Register</h2>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />

        <input
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Bio"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />

        <input
          value={profilePic}
          onChange={(e) => setProfilePic(e.target.value)}
          placeholder="Profile picture"
        />

        <button>Register</button>
        <p className='auth-switch'>Already have an account? <Link to='/login'>Log in</Link></p>
      </form>
    </div>
  )
}

export default Register
