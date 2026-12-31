import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Login from './features/auth/pages/Login';
import Register from './features/auth/pages/Register';
import Post from './features/posts/components/Post';
import Feed from './features/posts/pages/Feed';
import CreatePost from './features/posts/pages/CreatePost';

const AppRoutes = () => {
  return (
    <Routes>

      <Route path='/' element={<Login />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/feed' element={<Feed />} />
      <Route path='/create-post' element={<CreatePost />} />
    </Routes>
  )
}

export default AppRoutes
