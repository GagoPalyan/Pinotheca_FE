import Icon from '@/components/shared/icon';
import { useTranslations } from 'next-intl';

interface IMediaStats {
  likesCount: number;
  sharesCount: number;
}

function MediaStats({ likesCount, sharesCount }: IMediaStats) {
  const t = useTranslations('picture');

  return (
    <div className="w-full max-w-lg flex items-center gap-5 meta-semibold">
      <div className="flex items-center gap-1.5">
        <Icon name="favorites" size={5} color="var(--color-primary-600)" />
        <span className="text-gray-600">{likesCount}</span>
        <span className="text-gray-500">{t('likes')}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Icon name="share" size={5} color="var(--color-primary-600)" />
        <span className="text-gray-600">{sharesCount}</span>
        <span className="text-gray-500">{t('shares')}</span>
      </div>
    </div>
  );
}

export default MediaStats;
