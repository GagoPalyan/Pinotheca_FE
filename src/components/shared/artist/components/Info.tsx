import type { TAuthorCard } from '@/types/artist.types';

function CardInfo({
  firstname,
  lastname,
  basedIn,
}: Pick<TAuthorCard, 'firstname' | 'lastname' | 'basedIn'>) {
  return (
    <div className="flex flex-col">
      <h3 className="base-semibold truncate text-gray-950">
        {firstname} {lastname}
      </h3>
      <span className="base-regular text-gray-600">{basedIn}</span>
    </div>
  );
}

export default CardInfo;
