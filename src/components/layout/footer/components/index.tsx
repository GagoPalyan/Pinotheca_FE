import { useTranslations } from 'next-intl';
import Category from './Category';
import { FOOTER_LINKS } from '../constants';
import Info from './Info';
import Contacts from './Contacts';
import SocialLinks from './SocialLinks';

function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="w-full p-7 flex flex-col items-center bg-primary-500">
      <div className="container flex flex-col gap-5 text-primary-25">
        <div className="w-full grid xl:grid-cols-5 md:grid-cols-3 grid-cols-2 gap-5">
          <Info />
          {FOOTER_LINKS.map(({ title, list }) => (
            <Category key={title} title={title} list={list} />
          ))}
          <Contacts />
        </div>
        <SocialLinks />
        <p className="small-normal pt-5 border-t border-t-primary-25">
          {t('copyright', { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
