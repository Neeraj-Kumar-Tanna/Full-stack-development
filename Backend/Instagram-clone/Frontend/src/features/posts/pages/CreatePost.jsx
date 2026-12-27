import React, { useState } from 'react'
import "../../../shared/style/button.scss"
import { usePost } from '../hooks/usePost';
import { useNavigate } from 'react-router-dom';
// import { createPost } from '../services/post.api';

const CreatePost = () => {
  const [caption, setCaption] = useState("");
  const [file , setFile] = useState(null);

  const {CreatePost } = usePost();
  const navigate = useNavigate();

  async function submitHandler(e) {
    e.preventDefault();

    const formdata = new FormData();

    formdata.append("caption" , caption);
    formdata.append("photo" , file);

    await CreatePost(formdata);
    navigate("/feed");

    // try {
    //   await CreatePost(formdata);
    //   navigate("/feed");
    // } catch (error) {
    //   console.error(
    //     "Post upload failed:",
    //     error.response?.status,
    //     error.response?.data ?? error.message
    //   );
    // }
  }

  return (
    <div>
      <form 
        onSubmit={submitHandler}
        >
          <input 
            value={caption}
            onChange={(e)=>setCaption(e.target.value)}
            type="text" 
            placeholder='Enter caption'/>
          <input 
            
            onChange={(e)=>setFile(e.target.files[0])}
            type="file" />
          <button className='button'>Submit</button>
        </form>
    </div>
  )
}

export default CreatePost
