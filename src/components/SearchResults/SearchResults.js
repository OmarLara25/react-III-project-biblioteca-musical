import "./styles.css";
import Song from "../Song/Song";


function SearchResults({ songs, onAddToLibrary }) {
    return (
        <main className="songs">
            {songs.map((song) => (
                <Song
                    key={song.id}
                    song={song}
                    onAddToLibrary={onAddToLibrary}
                />
            ))}
        </main>
    );
}

export default SearchResults;