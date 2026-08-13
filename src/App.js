import React, { useState, useEffect } from "react";
import Header from "./components/Header/Header";
import SearchResults from "./components/SearchResults/SearchResults";
import Library from "./components/Library/Library";
import "./App.css";

function App() {

  const [library, setLibrary] = useState([]);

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



  const songs = [
    {
      id: 1,
      titulo: "Bohemian Rhapsody",
      artista: "Queen",
      album: "A Night at the Opera",
      duracion: "5:55"
    },
    {
      id: 2,
      titulo: "Holy Wars... The Punishment Due",
      artista: "Megadeth",
      album: "Rust in Peace",
      duracion: "6:32"
    },
    {
      id: 3,
      titulo: "Fear of the Dark",
      artista: "Iron Maiden",
      album: "Fear of the Dark",
      duracion: "7:18"
    }
  ];

  return (
    <div className="App">
      <Header />

      <SearchResults
        songs={songs}
        onAddToLibrary={addToLibrary}
      />

      <Library songs={library} />
    </div>
  );
}

export default App;