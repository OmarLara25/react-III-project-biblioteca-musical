import "./styles.css";

function Song({ song, onAddToLibrary }) {
    return (
        <article className="song">
            <h2 className="song__title">{song.titulo}</h2>
            <p className="song__artist">Artista: {song.artista}</p>
            <p className="song__album">Álbum: {song.album}</p>
            <p className="song__duration">Duración: {song.duracion}</p>

            {onAddToLibrary && (
                <button onClick={() => onAddToLibrary(song)}>
                    Agregar a mi biblioteca
                </button>
            )}
        </article>
    );
}

export default Song;