import axios from "axios";

const api = axios.create({
    baseURL : "/api/userrelation",
    withCredentials : true,
});


export async function getRelationData(){
    const response = await api.get("/getrelationdata");
    return response.data;
}

export async function followUser(userId){
    const response = await api.post(`/follow/${userId}`);
    return response.data;
}

export async function unfollowUser(userId){
    const response = await api.post(`/unfollow/${userId}`);
    return response.data;
}