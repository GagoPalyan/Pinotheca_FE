import { PageUrls } from '@/types';
import { TFooterCategory } from '../types';

const EXPLORE_LiST: TFooterCategory[] = [
  {
    title: 'gallery',
    link: PageUrls.GALLERY,
  },
  {
    title: 'artists',
    link: PageUrls.ARTISTS,
  },
];

const CUSTOMER_SERVICE_LIST: TFooterCategory[] = [
  {
    title: 'contact-us',
    link: PageUrls.CONTACT_US,
  },
  {
    title: 'faq',
    link: PageUrls.FAQ,
  },
  {
    title: 'shipping',
    link: PageUrls.SHIPPING_AND_RETURNS,
  },
  {
    title: 'privacy-policy',
    link: PageUrls.PRIVACY_POLICY,
  },
];

const CONTACT_LIST = ['address', 'email', 'phone'];

const FOOTER_LINKS = [
  {
    title: 'explore',
    list: EXPLORE_LiST,
  },
  {
    title: 'customer-service',
    list: CUSTOMER_SERVICE_LIST,
  },
];

export { CONTACT_LIST, FOOTER_LINKS };
