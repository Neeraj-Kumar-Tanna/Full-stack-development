import React from 'react'
import { BrowserRouter } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Login from './features/auth/pages/Login';
import Register from './features/auth/pages/register';
import Post from './features/posts/components/Post';
import Feed from './features/posts/pages/Feed';
import CreatePost from './features/posts/pages/CreatePost';

const AppRoutes = () => {
  return (
    <div>
        <BrowserRouter>
            <Routes>
                <Route path='/login' element={<Login/>} />
                <Route path='/register' element={<Register />} />

                <Route path='/feed' element={<Feed/>} />
                <Route path='/create-post' element={<CreatePost/>} />
            </Routes>
        </BrowserRouter>
      
    </div>
  )
}

export default AppRoutes
