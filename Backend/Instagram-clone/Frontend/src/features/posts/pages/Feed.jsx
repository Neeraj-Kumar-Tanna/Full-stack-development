import React, { useEffect } from 'react'
import { usePost } from '../hooks/usePost'
import Post from '../components/Post';
import "../style/feed-page.scss"
import Navbar from '../components/Navbar';

const Feed = () => {

  const {loading , feed , FeedHandler} = usePost();


  
  
  

  async function getfeed(){
    const data = await FeedHandler();
    // console.log(data);
  }

  // if(loading){
  //   return <main><h1>Loading feed....</h1></main>
  // }


  useEffect(()=>{
    console.log("first render");
    getfeed();
  } , []);

  useEffect(()=>{
    console.log("re-rendered by feed change");
  } , [feed]);
  
  if(loading){
    return <h1>feed loading....</h1>
  }

  return (
    <main>
      <Navbar />
      
    <div className='feed-page'>
      {
        feed.map((post)=>{

          return <Post post={post} />
          // return <h1>{post.user.username}</h1>
        })
        
      }
    </div>
    </main>
  )
}

export default Feed
