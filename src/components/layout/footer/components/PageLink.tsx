import { useTranslations } from 'next-intl';
import Link from 'next/link';

interface PageLinkProps {
  link: string;
  title: string;
}

function PageLink({ link, title }: PageLinkProps) {
  const t = useTranslations('common.pages');

  return (
    <Link href={link} className="hover:underline text-sm">
      {t(title)}
    </Link>
  );
}

export default PageLink;
