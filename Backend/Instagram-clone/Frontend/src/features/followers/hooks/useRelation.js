import { useCallback, useContext } from "react";
import { RelationContext } from "../relation.context";
import { followUser, getRelationData, unfollowUser } from "../services/relation.api";

export function useRelation(){
    const context = useContext(RelationContext);

    if (!context) {
        throw new Error("useRelation must be used within a RelationProvider");
    }

    const { loading, setLoading, error, setError, relationData, setRelationData } = context;

    const handleGetRelationData = useCallback(async () => {
        setLoading(true);
        setError("");
        try {
            const response = await getRelationData();
            setRelationData(response);
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Unable to load followers and following.");
        } finally {
            setLoading(false);
        }
    }, [setError, setLoading, setRelationData]);

    const handleFollowUser = useCallback(async (userId) => {
        setError("");
        try {
            await followUser(userId);
            await handleGetRelationData();
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Unable to follow this user.");
        }
    }, [handleGetRelationData, setError]);

    const handleUnfollowUser = useCallback(async (userId) => {
        setError("");
        try {
            await unfollowUser(userId);
            await handleGetRelationData();
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Unable to unfollow this user.");
        }
    }, [handleGetRelationData, setError]);

    return {
        handleGetRelationData,
        relationData,
        loading,
        error,
        handleFollowUser,
        handleUnfollowUser
    }
}