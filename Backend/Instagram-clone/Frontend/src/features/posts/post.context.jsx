import React, { createContext, useState } from 'react'

export const PostContext = createContext();

export const PostProvider = ({children}) => {
    const [loading, setLoading] = useState(false);
    const [feed , setFeed] = useState([]);


  return (
    <div>
      <PostContext.Provider value={{loading , setLoading , feed , setFeed}}>
        {children}
      </PostContext.Provider>
    </div>
  )
}
