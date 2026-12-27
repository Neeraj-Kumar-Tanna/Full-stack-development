import React, { createContext, useState } from 'react'
import { login, register } from './services/auth.api';


export const AuthContext =  createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState({});
    const [loading , setLoading] = useState(false);

    const loginHandler = async (obj)=>{
        try{
            setLoading(true);
            const response = await login(obj);
            setUser(response.user);
            return response.user;
        }
        catch(err){
            console.log("login err" ,err)
        }
        finally{
            setLoading(false)
        }
    }

    const registerHandler = async (obj)=>{
        try{
            setLoading(true);
            const response = await register(obj);
            setUser(response);
        }
        catch(err){
            console.log(err);
        }
        finally{
            setLoading(false);
        }
    }


  return (
    <AuthContext.Provider value={{ user, loading, loginHandler, registerHandler }}>
        {children}
    </AuthContext.Provider>
  )
}
