import useMusic from "../hooks/useMusic"

export default function AllSongs(){
    const{ allSongs, handlePlay, currentTrackIndex } = useMusic()
    return (
        <div className="all-songs">
            <h2>All Songs ({allSongs.length})</h2>    
            {allSongs.map((song, key) => (
                <div key={key} 
                onClick={() => handlePlay(song, key)} 
                className={`song-card ${currentTrackIndex === key ? "active" : ""}`}>
                    <div className="song-info">
                        <h3 className="song-title">{song.title}</h3>
                        <p className="song-artist">{song.artist}</p>
                        <span className="song-duration">{song.duration}</span>
                
                    </div>
                    <div className="play-button">
                            {currentTrackIndex === key ? "♪" : "▶"}
                    </div>
                </div>
            ))}
        </div>
    )
}