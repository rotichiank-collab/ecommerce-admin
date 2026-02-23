import '../styles/SearchBar.css';

function SearchBar({ searchTerm, onSearchChange, placeholder = 'Search products...' }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={placeholder}
        className="search-input"
      />
    </div>
  );
}

export default SearchBar;
