import Song from "../Song/Song";
import "./styles.css";

function Library({ songs }) {
    return (
        <section className="library">
            <h2>Mi biblioteca</h2>

            {songs.map((song) => (
                <Song
                    key={song.id}
                    song={song}
                />
            ))}
        </section>
    );
}

export default Library;