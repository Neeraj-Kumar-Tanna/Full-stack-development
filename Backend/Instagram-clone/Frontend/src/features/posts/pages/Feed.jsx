import React, { useEffect } from 'react'
import { usePost } from '../hooks/usePost'
import Post from '../components/Post';
import "../style/feed-page.scss"
import Navbar from '../components/Navbar';
import UserRelation from '../../followers/pages/UserRelation';

const Feed = () => {

  const {loading , feed , FeedHandler , handleLikePost , handleUnlikePost} = usePost();

  async function getfeed(){
    const data = await FeedHandler();
  }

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

  console.log(feed);

  return (
    <main className='feed-page-main'>
      <Navbar />
      <div className='UserAndFeed'>
        <UserRelation />
        <div className='feed-page'>
          {
            feed.map((post)=>{
              return <Post post={post}  FeedHandler={FeedHandler} handleLikePost={handleLikePost} handleUnlikePost={handleUnlikePost} />
            })
            
          }
        </div>
      </div>
    </main>
  )
}

export default Feed