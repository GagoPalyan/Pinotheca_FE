import Headline from '@/components/shared/headline';
import Content from './Content';
import Breadcrumbs from '@/components/shared/breadcrumbs/components';
import Pagination from '@/components/shared/pagination';
import type { IPicturesResponse } from '../types';
import Filters from '@/components/shared/filters';
import { useTranslations } from 'next-intl';

function GalleryPage({ data }: { data: IPicturesResponse }) {
  const t = useTranslations('gallery.headline');

  const { data: pictures, meta, filters } = data;

  return (
    <div className="relative w-full bg-primary-25 h-layout">
      <Breadcrumbs />
      <Headline title={t('title')} description={t('description')} />
      <Filters filters={filters} />
      <Content pictures={pictures} />
      <Pagination {...meta} />
    </div>
  );
}

export default GalleryPage;
