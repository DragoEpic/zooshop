import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './style/SearchBar.css';

const SearchBar = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const searchRef = useRef(null);

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            if (query.trim()) {
                axios.get(`http://localhost:5000/api/search?q=${query}`)
                    .then(res => setResults(res.data))
                    .catch(err => console.error(err));
            } else {
                setResults([]);
            }
        }, 300);

        return () => clearTimeout(delayDebounce);
    }, [query]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setResults([]);
                setQuery('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="search-bar" ref={searchRef}>
            <input
                type="text"
                placeholder="Улюблений корм? Іграшка? Шукай тут!"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            {results.length > 0 && (
                <div className="search-results">
                    {results.slice(0, 8).map(item => (
                        <Link
                            key={item.id}
                            to={`/product/${item.category}/${item.subcategory}/${item.id}`}
                            className="search-item"
                            onClick={() => setQuery('')}
                        >
                            {item.title}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchBar;
