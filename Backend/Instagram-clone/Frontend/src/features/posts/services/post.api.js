import axios from 'axios'

const api = axios.create({
    baseURL : "http://localhost:3000/api/posts",
    withCredentials : true,
})

export async function feedAPI(){
    const response = await api.get("/feed");

    return response.data.feed;
}

export async function createPost(formdata){
    await api.post("/create-post" , formdata);

    // const response = await api.post("/create-post" , formdata);
    // return response.data;
}

export async function likePost(postId) {
    try{
        return await api.post("/like/"+postId);
    }
    catch(err){
        console.log(err);
    }
}

export async function unlikePost(postId) {
    try{
        return await api.post("/unlike/"+postId);
    }
    catch(err){
        console.log(err);
    }
}

