import { useContext } from "react";
import { PostContext } from "../post.context";
import { createPost, feedAPI } from "../services/post.api";
import {useNavigate} from 'react-router-dom'


export function usePost(){
    const {loading , setLoading , feed , setFeed} = useContext(PostContext);


    async function  FeedHandler() {
        setLoading(true);
        const response = await feedAPI();
        setLoading(false);
        setFeed(response);

        return response;
    }

    async function CreatePost(formdata){
        setLoading(true);
        await createPost(formdata);
        setLoading(false);

        // try {
        //     return await createPost(formdata);
        // } finally {
        //     setLoading(false);
        // }
    }

    return ({
        loading ,
        feed,
        FeedHandler,
        CreatePost
    })
}