import { Search } from 'lucide-react';

interface SearcherProps {
  onSearchSubmit: (searchTerm: string) => void;
}

export function Searcher({ onSearchSubmit }: SearcherProps) {
  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const searchTerm = (e.target as HTMLFormElement).elements.namedItem('search') as HTMLInputElement;
    onSearchSubmit(searchTerm.value);
  };

  return (
    <form className="w-full" onSubmit={handleSearch}>
      <div className='relative'> 
        <input 
          type="text" 
          name="search"
          className="focus:outline-none w-full px-8 py-6 pr-16 text-lg bg-surface shadow-xl rounded-2xl transition-all text-primary input-placeholder"
          placeholder="Search anything..."
        />
        <button
          type="submit"
          className="absolute right-6 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors"
        >
          <Search size={28} /> 
        </button>
      </div>
    </form>
  );
}
