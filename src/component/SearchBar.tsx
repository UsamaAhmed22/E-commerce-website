const SearchBar = ({ searchText, onSearch }) => {
    return(
        <div className="search-bar">
            <input
            type="text"
            placeholder="Search Products..."
            value={searchText}
            onChange={(e) => onSearch(e.target.value)}
            />
        </div>
    )
}

export default SearchBar;