import CardActions from './Actions';
import CardInfo from './Info';
import Link from 'next/link';
import { PageUrls } from '@/types/path.types';
import type { TAuthorCard } from '@/types/artist.types';
import CardImage from './Image';

function Artist({ id, firstname, lastname, imageUrl, basedIn, isFollowed }: TAuthorCard) {
  const href = `${PageUrls.ARTISTS}/${id}`;

  return (
    <div className="flex flex-col gap-2 p-1 rounded-xl shadow-sm bg-primary-50">
      <Link href={href} className="flex flex-col gap-2">
        <CardImage firstname={firstname} lastname={lastname} imageUrl={imageUrl} />
      </Link>
      <div className="flex justify-between gap-2">
        <CardInfo firstname={firstname} lastname={lastname} basedIn={basedIn} />
        <CardActions id={id} isFollowed={isFollowed} />
      </div>
    </div>
  );
}

export default Artist;
