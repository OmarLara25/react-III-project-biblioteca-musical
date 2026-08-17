import { useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import "./styles.css";

function SongDetail() {
    const { id } = useParams();

    const url = `/api/v1/json/2/album.php?m=${id}`;

    const { data, loading, error, refetch } = useFetch(url);

    if (loading) {
        return <p className="song-detail__message">Cargando...</p>;
    }

    if (error) {
        return (
            <div className="song-detail__message">
                <p>Hubo un problema al cargar los datos.</p>
                <button onClick={refetch}>Reintentar</button>
            </div>
        );
    }

    const album = data?.album?.[0];

    if (!album) {
        return (
            <p className="song-detail__message">
                No se encontró información del álbum.
            </p>
        );
    }

    return (
        <main className="song-detail">
            <section className="song-detail__card">

                <img
                    className="song-detail__image"
                    src={album.strAlbumThumb}
                    alt={`Portada del álbum ${album.strAlbum}`}
                />

                <div className="song-detail__info">
                    <h1>{album.strAlbum}</h1>

                    <p>
                        <strong>Artista:</strong> {album.strArtist}
                    </p>

                    <p>
                        <strong>Año:</strong>{" "}
                        {album.intYearReleased || "No disponible"}
                    </p>

                    <p>
                        <strong>Género:</strong>{" "}
                        {album.strGenre || "No disponible"}
                    </p>

                    <p>
                        <strong>Estilo:</strong>{" "}
                        {album.strStyle || "No disponible"}
                    </p>

                    <p>
                        <strong>País:</strong>{" "}
                        {album.strCountry || "No disponible"}
                    </p>

                    <p className="song-detail__description">
                        <strong>Descripción:</strong>{" "}
                        {album.strDescriptionES ||
                            album.strDescriptionEN ||
                            "No hay descripción disponible."}
                    </p>
                </div>

            </section>
        </main>
    );
}

export default SongDetail;