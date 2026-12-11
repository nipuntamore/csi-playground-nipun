
'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';
import { Search, X } from 'lucide-react';
import { useState } from 'react';

export default function SearchBar({
  placeholder = 'Search a question...',
}: {
  placeholder?: string;
}) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const [searchTerm, setSearchTerm] = useState(
    searchParams.get('query')?.toString() || ''
  );

  // Update URL after user stops typing for 300ms
  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (term.trim()) {
      params.set('query', term.trim());
    } else {
      params.delete('query');
    }

    const queryString = params.toString();
    replace(queryString ? `${pathname}?${queryString}` : pathname);
  }, 300);

  const clearSearch = () => {
    setSearchTerm('');
    handleSearch.cancel();

    const params = new URLSearchParams(searchParams.toString());
    params.delete('query');

    const queryString = params.toString();
    replace(queryString ? `${pathname}?${queryString}` : pathname);
  };

  return (
    <div className="w-full">
      <div className="group flex w-full items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-foreground transition-all duration-200 hover:border-[#48BAA7]/60 focus-within:border-[#48BAA7] focus-within:ring-2 focus-within:ring-[#48BAA7]/20">

        {/* Search Icon */}
        <Search
          size={20}
          className="shrink-0 text-foreground/50 transition-colors group-focus-within:text-[#48BAA7]"
        />

        {/* Search Input */}
        <input
          type="search"
          value={searchTerm}
          placeholder={placeholder}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            handleSearch(e.target.value);
          }}
          aria-label="Search questions"
          className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-foreground/40 sm:text-base"
        />

        {/* Clear Button */}
        {searchTerm && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-foreground/50 transition hover:bg-[#48BAA7]/10 hover:text-[#48BAA7]"
          >
            <X size={17} />
          </button>
        )}

      </div>
    </div>
  );
}
