import React, { useState } from 'react'
import "../../../shared/style/button.scss"
import { usePost } from '../hooks/usePost';
import { useNavigate } from 'react-router-dom';
import "../style/create-post.scss"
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
    <main className='create-post-page'>
      <form className='create-post-form' onSubmit={submitHandler}>
        <h1>Create a post</h1>
        <label className='create-post-caption-label' htmlFor='post-caption'>Caption</label>
        <input
          id='post-caption'
          className='create-post-caption'
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          type='text'
          placeholder='Write a caption'
        />
        <div className='create-post-upload'>
          <input
            id='post-photo'
            className='create-post-file-input'
            onChange={(e) => setFile(e.target.files[0])}
            type='file'
          />
          <label className='create-post-file-label' htmlFor='post-photo'>Choose a photo</label>
          <span className='create-post-file-name'>{file?.name || 'No photo selected'}</span>
        </div>
        <button className='button' type='submit'>Create post</button>
      </form>
    </main>
  )
}

export default CreatePost
