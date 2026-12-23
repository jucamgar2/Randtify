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


const getAllPlaylists = async (authToken, initialUrl) => {
    let next = initialUrl;
    let allPlaylists = [];
    while (next) {
        const data = await getPlaylists(authToken, next);
        allPlaylists = [...allPlaylists, ...data.items];
        next = data.next;
    }
    return allPlaylists;
};


export function usePlaylists(authToken, userId, next) {
    return useQuery({
        queryKey: ["playlists", userId, next],
        queryFn: () => getPlaylists(authToken, next),
        enabled: !!authToken && !!userId && !!next,
        staleTime: ONE_DAY,
    })
}

export function useAllPlaylists(authToken, userId) {
    return useQuery({
        queryKey: ["allPlaylists", userId],
        queryFn: () => getAllPlaylists(
            authToken,
            "https://api.spotify.com/v1/me/playlists?limit=50"
        ),
        enabled: !!authToken && !!userId,
        staleTime: ONE_DAY,
    });
}
