import React from 'react'
import "../style/user.scss"

const User = ({ user, actionLabel, onAction, disabled = false }) => {
  if (!user) {
    return null
  }

  return (
    <div className='user-comp'>
      <div className='user-data'>
        <img src={user.profile_pic} alt={`${user.username}'s profile`} />
        <p>{user.username}</p>
      </div>
      {actionLabel && onAction && (
        <button type='button' onClick={onAction} disabled={disabled}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export default User
