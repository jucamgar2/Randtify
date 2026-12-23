import { PlayIcon } from "@heroicons/react/16/solid";
import './playlists.css';
import { randomReproduction } from "../../common/PalylistsRandomReproduction";
import { useAllPlaylists } from "../../common/UseGetPlaylists";


const Playlists = () => {
    const authToken = localStorage.getItem('access_token');
    
    const userId = localStorage.getItem("user");

    const {
        data: playlists,
        isLoading,
        isError,
        error
    } = useAllPlaylists(
        authToken,
        userId,
        "https://api.spotify.com/v1/me/playlists?limit=50"
    )

    if (isLoading) return <p>Cargando...</p>;

    if (isError) return <p>{error.message}</p>;
    
    return <div className="playlists">
        <h1>Tus playlists</h1>
        <div className="playlists-container">
            <div className="all-playlists-items">
                {playlists.length === 0 && <h1>Cargando...</h1>}
                {playlists.length > 0 && playlists.map((playlist) => (
                    <div key={playlist.id} className="all-playlists-item">
                        <img src={playlist.images[0].url} alt={playlist.name}/>
                        <p>
                            {playlist.name}
                        </p>
                        <div className="playlist-play-container" onClick={() => {randomReproduction(playlist.id, authToken)}}>
                            <PlayIcon className="play-playlist-icon-btn" />
                        </div>
                    </div>
                ))
                    
                }
            </div>
        </div>
        <div className="playlists-blank-space">

            </div>
    </div>
}

export default Playlists;