import React from 'react'
import AppRoutes from './AppRoutes'
import { AuthProvider } from './features/auth/auth.context'
import { PostProvider } from './features/posts/post.context'


const App = () => {
  return (
    <div>

      
      <AuthProvider>
        <PostProvider>
          <AppRoutes/>
        </PostProvider>
      </AuthProvider>
    </div>
  )
}

export default App
