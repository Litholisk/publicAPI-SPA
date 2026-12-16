import '../styles/SearchBar.css';
interface SearchProps<T> {
    searchService: (input: string) => T[];
    setResults: (results: T[]) => void;
}

function SearchBar<T>({searchService, setResults}: SearchProps<T>) {
    // take user input (string)
    
    return (
        <div className="search-bar">
            <form>
                <input type="text" placeholder="Search for your recipe...">
                </input>
                <button className="search-button">
                    Search
                </button>
            </form>
        </div>
    );
}

export default SearchBar;
