import { createContext, useState } from "react"

export const RelationContext = createContext(null);

export function RelationProvider({children}){
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [relationData, setRelationData] = useState({
        followers: [],
        following: [],
        other: []
    });

    return (
        <RelationContext.Provider value={{
            loading,
            setLoading,
            error,
            setError,
            relationData,
            setRelationData
        }}>
            {children}
        </RelationContext.Provider>
    );
}