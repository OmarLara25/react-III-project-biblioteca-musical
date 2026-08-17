import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import SearchBar from "./components/SearchBar/SearchBar";
import SearchResults from "./components/SearchResults/SearchResults";
import Library from "./components/Library/Library";
import SongDetail from "./components/SongDetail/SongDetail";
import useFetch from "./hooks/useFetch";
import "./App.css";

function App() {

  const [library, setLibrary] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearchTerm, setSubmittedSearchTerm] = useState("");
  const [searchUrl, setSearchUrl] = useState("");

  const { data, loading, error, refetch } = useFetch(searchUrl);

  const addToLibrary = (song) => {
    setLibrary((currentLibrary) => {
      const alreadyExists = currentLibrary.some(
        (item) => item.id === song.id
      );

      if (alreadyExists) {
        return currentLibrary;
      }

      return [...currentLibrary, song];
    });
  };

  useEffect(() => {
    console.log("La biblioteca se actualizó:", library);
  }, [library]);

  const handleSearch = (event) => {
    event.preventDefault();

    if (!searchTerm.trim()) {
      return;
    }

    const term = searchTerm.trim();

    setSubmittedSearchTerm(term);

    const url = `/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(term)}`;

    setSearchUrl(url);
  };

  return (
    <div className="App">
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <SearchBar
                searchTerm={searchTerm}
                onSearchTermChange={setSearchTerm}
                onSearch={handleSearch}
              />

              {loading && <p>Cargando...</p>}

              {error && (
                <div>
                  <p>Hubo un problema al cargar los datos.</p>
                  <button onClick={refetch}>
                    Reintentar
                  </button>
                </div>
              )}

              {data?.album && data.album.length > 0 && (
                <SearchResults
                  songs={data.album.map((album) => ({
                    id: album.idAlbum,
                    titulo: album.strAlbum,
                    artista: album.strArtist,
                    album: album.strAlbum,
                    anio: album.intYearReleased
                  }))}
                  onAddToLibrary={addToLibrary}
                />
              )}

              {data?.album === null && submittedSearchTerm && (
                <p className="no-results">
                  No encontramos resultados para "{submittedSearchTerm}".
                  <br />
                  Revisa tu búsqueda o intenta con otra banda.
                </p>
              )}

              <Library songs={library} />
            </>
          }
        />

        <Route
          path="/song/:id"
          element={<SongDetail />}
        />
      </Routes>
    </div>
  );
}

export default App;