import { useTranslations } from 'next-intl';
import { TFooterCategory } from '../types';
import PageLink from './PageLink';

interface CategoryProps {
  title: string;
  list: TFooterCategory[];
}

function Category({ title, list }: CategoryProps) {
  const t = useTranslations('footer.categories');

  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-lg font-semibold">{t(title)}</h3>

      <div className="flex flex-col gap-2">
        {list.map(({ title, link }) => (
          <PageLink key={title} link={link} title={title} />
        ))}
      </div>
    </div>
  );
}

export default Category;
