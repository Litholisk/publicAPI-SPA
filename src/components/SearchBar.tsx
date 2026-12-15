interface SearchProps<T> {
    searchService: (input: string) => T[];
    setResults: (results: T[]) => void;
}

function SearchBar<T>({searchService, setResults}: SearchProps<T>) {
    // take user input (string)
    
    return (
        <>
        </>
    );
}

export default SearchBar;
