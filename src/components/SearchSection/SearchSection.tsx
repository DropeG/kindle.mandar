import { SearchTitle } from "./SearchTitle";
import { Searcher } from './Searcher';
import { useState } from 'react';
import { scrapeLibgen } from "../../utils/scraper/libgen";

export function SearchSection() {
  const [results, setResults] = useState([]);

  const handleSearch = async (searchTerm: string) => {
    const books = await scrapeLibgen(searchTerm);
    setResults(books);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#B7E2F3]">
      <div className="w-full max-w-2xl px-4">
        <SearchTitle />
        <Searcher onSearchSubmit={handleSearch} /> 
        {/* Render search results */}
        <div>
          {results.map((book, index) => (
            <div key={index}>
              <h3>{book.title}</h3>
              <p>{book.author}</p>
              <a href={book.link}>Download</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
