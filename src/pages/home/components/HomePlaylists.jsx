import { PlayIcon } from "@heroicons/react/16/solid";
import { randomReproduction } from "../../../common/PalylistsRandomReproduction";
import { usePlaylists } from "../../../common/UseGetPlaylists";

const HomePlaylists = () => {
    const authToken = localStorage.getItem('access_token');
    const userId = localStorage.getItem("user");

    const {
        data: userPlaylists,
        isLoading,
        isError,
        error
    } = usePlaylists(
        authToken,
        userId,
        "https://api.spotify.com/v1/me/playlists?limit=50"
    );

    const playlists = userPlaylists?.items
        ? [...userPlaylists.items]
            .sort((a, b) => Number(b.items.total) - Number(a.items.total))
            .slice(0, 9)
        : [];

    if (isLoading) return <p>Cargando...</p>;

    if (isError) return <p>{error.message}</p>;

    return (
        <div className="playlists-home-container">
            <div className="playlists-items">
                {playlists?.map((playlist) => (
                    <div className="playlists-item">
                        <img src={playlist.images[0]?.url} alt={playlist.name}/>
                        <p>
                            {playlist.name}
                        </p>
                        <div className="play-container" onClick={() => {randomReproduction(playlist.id, authToken)}}>
                            <PlayIcon className="play-icon-btn" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default HomePlaylists;