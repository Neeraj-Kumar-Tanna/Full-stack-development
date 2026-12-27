import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api/auth",
    withCredentials : true
})

// path : /api/auth/login
export async function login(obj){
    const response = await api.post("/login" , obj);
    return response.data;
}

// path : /api/auth/register
export async function register(obj){
    let response ;
    try{
        response = await api.post("/register" , obj)
    }catch(e){
        throw e
    }

    return response.data.user;
}

//path : /api/auth/get-me
export async function getMe() {
    try{
        await api.get("/get-me")
            .then((e)=>{
                console.log("get me : " , e);
            })
            .catch((e)=>{
                console.log("get-me error : " , e);
            })
    }
    catch(e){
        throw e
    }
}