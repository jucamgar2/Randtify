import { useQuery } from "@tanstack/react-query";

const ONE_DAY = 24 * 60 * 60 * 1000;

const getPlaylists = async (authToken, next) => {
    const response = await fetch(
        next,
        {
            method: "GET",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Authorization": `Bearer ${authToken}`
            }
        }
    );

    if(!response.ok) {
        throw new Error("Error fetching playlists");
    }

    return response.json();
}

export function usePlaylists(authToken, userId, next) {
    return useQuery({
        queryKey: ["playlists", userId, next],
        queryFn: () => getPlaylists(authToken, next),
        enabled: !!authToken && !!userId && !!next,
        staleTime: ONE_DAY,
    })
}