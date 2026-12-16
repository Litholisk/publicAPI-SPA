import React, { useState } from 'react';
import '../styles/SearchBar.css';
interface SearchProps {
    setQuery: (results: string) => void;
}

function SearchBar({ setQuery }: SearchProps) {
    const [text, setText] = useState<string>("");

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        setQuery(text);
    };

    return (
        <div className="search-bar">
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" placeholder="Search for your recipe..." 
                    value={text} onChange={e => setText(e.target.value)}
                />
                <button className="search-button">
                    Search
                </button>
            </form>
        </div>
    );
}

export default SearchBar;
