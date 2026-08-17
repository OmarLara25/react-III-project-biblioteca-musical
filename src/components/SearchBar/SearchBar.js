function SearchBar({ searchTerm, onSearchTermChange, onSearch }) {
    return (
        <form onSubmit={onSearch}>
            <input
                type="text"
                value={searchTerm}
                onChange={(event) => onSearchTermChange(event.target.value)}
                placeholder="Buscar artista..."
            />

            <button type="submit">
                Buscar
            </button>
        </form>
    );
}

export default SearchBar;