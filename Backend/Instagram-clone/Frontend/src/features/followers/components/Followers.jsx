import React from 'react'
import User from './User'

const Followers = ({ followers = [], followingIds = new Set(), onFollow, busyUserId }) => {
  return (
    <section className='relation-section'>
      <h2>Followers <span>{followers.length}</span></h2>
      {followers.length === 0 ? (
        <p className='relation-empty'>No followers yet.</p>
      ) : (
        <div className='relation-users'>
          {followers.map(({ follower }) => {
            if (!follower) return null

            const userId = String(follower._id)
            const alreadyFollowing = followingIds.has(userId)
            return (
              <User
                key={userId}
                user={follower}
                actionLabel={alreadyFollowing ? 'Following' : 'Follow'}
                onAction={alreadyFollowing ? undefined : () => onFollow(userId)}
                disabled={busyUserId === userId || alreadyFollowing}
              />
            )
          })}
        </div>
      )}
    </section>
  )
}

export default Followers