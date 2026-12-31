import React from 'react'
import User from './User'

const Following = ({ following = [], onUnfollow, busyUserId }) => {
  return (
    <section className='relation-section'>
      <h2>Following <span>{following.length}</span></h2>
      {following.length === 0 ? (
        <p className='relation-empty'>You are not following anyone yet.</p>
      ) : (
        <div className='relation-users'>
          {following.map(({ following: user }) => {
            if (!user) return null

            const userId = String(user._id)
            return (
              <User
                key={userId}
                user={user}
                actionLabel='Unfollow'
                onAction={() => onUnfollow(userId)}
                disabled={busyUserId === userId}
              />
            )
          })}
        </div>
      )}
    </section>
  )
}

export default Following
