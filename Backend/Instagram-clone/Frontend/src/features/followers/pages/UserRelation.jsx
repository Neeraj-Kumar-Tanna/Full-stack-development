import React, { useEffect, useMemo, useState } from 'react'
import Following from '../components/Following'
import Followers from '../components/Followers'
import Other from '../components/Other'
import "../style/userRelation.scss"
import { useRelation } from '../hooks/useRelation'

const UserRelation = () => {
  const {
    handleGetRelationData,
    handleFollowUser,
    handleUnfollowUser,
    relationData,
    loading,
    error
  } = useRelation()
  
  const [busyUserId, setBusyUserId] = useState("")

  useEffect(() => {
    handleGetRelationData()
  }, [handleGetRelationData])

  const followingIds = useMemo(
    () => new Set(
      relationData.following
        .map(({ following }) => following?._id)
        .filter(Boolean)
        .map(String)
    ),
    [relationData.following]
  )

  async function follow(userId) {
    setBusyUserId(userId)
    try {
      await handleFollowUser(userId)
    } finally {
      setBusyUserId("")
    }
  }

  async function unfollow(userId) {
    setBusyUserId(userId)
    try {
      await handleUnfollowUser(userId)
    } finally {
      setBusyUserId("")
    }
  }

  return (
    <aside className='userRelation' aria-label='Your follower relationships'>
      {error && <p className='relation-error' role='alert'>{error}</p>}
      {loading && <p className='relation-loading'>Loading relationships...</p>}
      <Followers
        followers={relationData.followers}
        followingIds={followingIds}
        onFollow={follow}
        busyUserId={busyUserId}
      />
      <Following
        following={relationData.following}
        onUnfollow={unfollow}
        busyUserId={busyUserId}
      />
      <Other
        users={relationData.other}
        onFollow={follow}
        busyUserId={busyUserId}
      />
    </aside>
  )
}

export default UserRelation
