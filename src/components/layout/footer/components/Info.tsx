import Logo from '@/components/shared/logo';
import { useTranslations } from 'next-intl';

function Info() {
  const t = useTranslations('footer');

  return (
    <div className="col-span-2 max-xl:col-span-3 max-md:col-span-2 flex flex-col gap-7">
      <Logo white />
      <p className="base-normal text-primary-25">{t('description')}</p>
    </div>
  );
}

export default Info;
