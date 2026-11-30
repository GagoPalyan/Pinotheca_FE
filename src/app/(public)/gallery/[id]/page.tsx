import type { Metadata } from 'next';
import { Suspense } from 'react';
import Loading from '@/components/shared/loading';
import PicturePage, { getPicture } from '@/components/views/picture';

interface IPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: IPageProps): Promise<Metadata> {
  try {
    const { id } = await params;
    const { title, description } = await getPicture(id);

    return { title, description };
  } catch {
    return { title: 'Picture', description: 'Artwork details' };
  }
}

async function Picture({ params }: IPageProps) {
  const { id } = await params;
  const data = await getPicture(id);

  return (
    <Suspense fallback={<Loading />}>
      <PicturePage data={data} />
    </Suspense>
  );
}

export default Picture;
