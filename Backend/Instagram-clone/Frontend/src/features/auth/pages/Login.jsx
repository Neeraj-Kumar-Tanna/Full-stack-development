import { useState } from 'react'
import '../styles/form.scss'
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom'

const Login = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const { loginHandler, loading } = useAuth();

    if (loading) {
      return <h1>Loading login...</h1>;
    }

    async function submitHandler(e){
        e.preventDefault();
        
        await loginHandler({username , password});

        setPassword("");
        setUsername("");
    }

    console.log("hii");

    

  return (
    <div className="auth-page">
        
      <form
        className="auth-form"
        onSubmit={(e)=>submitHandler(e)}
      >
        <h2>Login</h2>
        <input 
            onChange={(e)=>setUsername(e.target.value)}
            value={username}
            type="text" 
            placeholder='enter Username'
            autoComplete='username'
            required />
        <input 
            onChange={(e)=>setPassword(e.target.value)}
            value={password}
            type="password"
            placeholder='enter Password'
            autoComplete='current-password'
            required />
        <button>Login</button>
        <p className='auth-switch'>Don't have an account? <Link to='/register'>Create an account</Link></p>
      </form>
    </div>
  )
}

export default Login
