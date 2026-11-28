import Link from 'next/link';
import { twMerge } from 'tailwind-merge';

interface LogoProps {
  white?: boolean;
}

function Logo({ white }: LogoProps) {
  return (
    <Link
      href="/"
      className={twMerge(
        'font-[Inria Serif] text-[18px] italic font-bold',
        white ? 'text-white' : 'text-black',
      )}
    >
      Pinotheca
    </Link>
  );
}

export default Logo;
