import { useTranslations } from 'next-intl';
import { CONTACT_LIST } from '../constants';
import Icon from '@/components/shared/icon';

function Contacts() {
  const t = useTranslations('footer');

  return (
    <div className="max-md:col-span-2 flex flex-col gap-6">
      <h3 className="text-lg font-semibold">{t('categories.contacts')}</h3>

      <div className="flex flex-col gap-2">
        {CONTACT_LIST.map((contact) => (
          <div className="flex items-center gap-2" key={contact}>
            <Icon name={contact} color="#f9f4f1" />
            <span className="base-normal text-primary-25">{t(`contacts.${contact}`)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Contacts;
