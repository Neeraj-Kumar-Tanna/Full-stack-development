import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './AppRoutes'
import { AuthProvider } from './features/auth/auth.context'
import { PostProvider } from './features/posts/post.context'
import { RelationProvider } from './features/followers/relation.context'


const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PostProvider>
          <RelationProvider>
            <AppRoutes />
          </RelationProvider>
        </PostProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
