import { QueueListIcon } from '@heroicons/react/16/solid';

const AddToQueue = () => {
    return <QueueListIcon className='play-icon'/>;
}

export default AddToQueue;

export const addToQueue = async (trackId) => {
    const authToken = localStorage.getItem('access_token');

    const response = await fetch(
        `https://api.spotify.com/v1/me/player/queue?uri=spotify:track:${trackId}`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${authToken}`
            }
        },
    );

    if(!response.ok) {
        console.error(response.status);
    }
}