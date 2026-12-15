type SearchService<T> = (input: string) => T[];
type SetResults<T> = (results: T[]) => void;

interface SearchProps<T> {
    searchService: SearchService<T>;
    setResults: SetResults<T>;
}

function SearchBar<T>({searchService, setResults}: SearchProps<T>) {
    return (
        <>
        </>
    );
}

export default SearchBar;
