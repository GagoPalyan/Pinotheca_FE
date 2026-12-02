'use client';

import ArtistsCard from '@/components/shared/artist';
import { IAuthor } from '@/types/artist.types';

function Content({ authors }: { authors: IAuthor[] }) {
  return (
    <section className="w-container h-max gap-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {authors.map((author) => (
        <ArtistsCard key={author.id} {...author} />
      ))}
    </section>
  );
}

export default Content;
