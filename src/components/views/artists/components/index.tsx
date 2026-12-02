import Breadcrumbs from '@/components/shared/breadcrumbs';
import Pagination from '@/components/shared/pagination';
import Content from './Content';
import Headline from '@/components/shared/headline';
import { useTranslations } from 'next-intl';

function ArtistsPage({ data }: { data: any }) {
  const t = useTranslations('artists.headline');

  const { data: authors, meta } = data;

  return (
    <div className="relative w-full bg-primary-25 h-layout">
      <Breadcrumbs />
      <Headline title={t('title')} description={t('description')} />
      {/* <Filters filters={filters} /> */}
      <Content authors={authors} />
      <Pagination {...meta} />
    </div>
  );
}

export default ArtistsPage;
