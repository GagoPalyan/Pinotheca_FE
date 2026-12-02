import type { Metadata } from 'next';
import ArtistsPage from '@/components/views/artists';
import { getArtists } from '@/components/views/artists/utils';
import type { ISearchParams } from '@/components/views/gallery';

export const metadata: Metadata = {
  title: 'Artists',
  description: 'Find your favorite artists',
};

export default async function Artists({ searchParams }: { searchParams: Promise<ISearchParams> }) {
  const params = await searchParams;
  const data = await getArtists(params);

  return <ArtistsPage data={data} />;
}
