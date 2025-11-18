import React, { useState } from 'react';

const SearchBar: React.FC<{ onSearch: (location: string) => void }> = ({ onSearch }) => {
    const [input, setInput] = useState('');

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (input.trim()) {
            onSearch(input.trim());
            setInput('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex justify-center mb-4">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter location"
                className="border rounded-l-md p-2"
            />
            <button type="submit" className="bg-blue-500 text-white rounded-r-md p-2">
                Search
            </button>
        </form>
    );
};

export default SearchBar;