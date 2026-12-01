'use client';

import { useState } from 'react';
import useDebounce from '@/hooks/useDebounce';
import useQueryParams from '@/hooks/useQueryParams';
import { useSearchParams } from 'next/navigation';
import Icon from '../icon';

function Search() {
  const searchParams = useSearchParams();
  const q = searchParams.get('search') ?? '';
  const [search, setSearch] = useState<string>(q);

  const setQueryParams = useQueryParams();
  const searchCallback = (search: string) => setQueryParams({ search });

  useDebounce(search, 300, searchCallback);

  return (
    <div className="w-full sm:max-w-3xs py-1 px-2 flex items-center rounded-md border border-primary-600 justify-between gap-1">
      <Icon name="search" size={5} color="var(--color-primary-600)" />
      <input
        id="search"
        name="search"
        type="text"
        placeholder="Search"
        value={search}
        className="w-full text-primary-600 outline-none"
        onChange={({ target }) => setSearch(target.value)}
      />
      {search && (
        <Icon name="x" size={5} iconClass="cursor-pointer" handleClick={() => setSearch('')} />
      )}
    </div>
  );
}

export default Search;
