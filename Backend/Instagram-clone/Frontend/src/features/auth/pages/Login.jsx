import { useEffect, useState } from 'react'
import '../styles/form.scss'
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const { loginHandler, loading  , user } = useAuth();

    const navigate = useNavigate();

    useEffect(() => {
      console.log("user " , user);
    }, [user])

    if (loading) {
      return <h1>Loading login...</h1>;
    }

    async function submitHandler(e){
        e.preventDefault();
        
        await loginHandler({username , password})
          .then(()=>{
            navigate("/feed");
          })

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
            onInput={(e)=>setUsername(e.target.value)}
            value={username}
            type="text" 
            placeholder='enter Username'/>
        <input 
            onInput={(e)=>setPassword(e.target.value)}
            value={password}
            type="text" placeholder='enter Password'/>
        <button>Login</button>
      </form>
    </div>
  )
}

export default Login
