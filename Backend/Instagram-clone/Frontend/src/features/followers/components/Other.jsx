import React from 'react'
import User from './User'

const Other = ({ users = [], onFollow, busyUserId }) => {
  return (
    <section className='relation-section'>
      <h2>Other users <span>{users.length}</span></h2>
      {users.length === 0 ? (
        <p className='relation-empty'>No other users to show.</p>
      ) : (
        <div className='relation-users'>
          {users.map((user) => {
            const userId = String(user._id)
            return (
              <User
                key={userId}
                user={user}
                actionLabel='Follow'
                onAction={() => onFollow(userId)}
                disabled={busyUserId === userId}
              />
            )
          })}
        </div>
      )}
    </section>
  )
}

export default Other
