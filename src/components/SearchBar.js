function SearchBar({ username, setUsername, onSearch }) {
  function handleKey(e) {
    if (e.key === "Enter") onSearch();
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Enter GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        onKeyDown={handleKey}
      />
      <button onClick={onSearch}>Search</button>
    </div>
  );
}

export default SearchBar;