import React from 'react'
import {useNavigate} from 'react-router-dom'
import '../style/nav.scss'
import '../../../shared/style/button.scss'

const Navbar = () => {

    const navigate = useNavigate();

    function createPost(e){
        e.preventDefault();

        navigate("/create-post");
    }

  return (
    <div className='navbar'>
      <h1>Instagram Feed</h1>
      <button 
        onClick={createPost}
        className='button'>Create Post</button>
    </div>
  )
}

export default Navbar
