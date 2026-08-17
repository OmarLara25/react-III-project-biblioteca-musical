import { Link } from "react-router-dom";
import "./styles.css";

function Song({ song, onAddToLibrary }) {
    return (
        <article className="song">
            <h2 className="song__title">{song.titulo}</h2>

            <p className="song__artist">
                Artista: {song.artista}
            </p>

            <p className="song__album">
                Álbum: {song.album}
            </p>

            <p className="song__year">
                Año: {song.anio}
            </p>

            <Link to={`/song/${song.id}`}>
                Ver detalles
            </Link>

            {onAddToLibrary && (
                <button onClick={() => onAddToLibrary(song)}>
                    Agregar a mi biblioteca
                </button>
            )}
        </article>
    );
}

export default Song;