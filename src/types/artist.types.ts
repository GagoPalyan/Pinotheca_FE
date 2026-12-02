interface IAuthor {
  id: string;
  firstname: string;
  lastname: string;
  imageUrl: string;
  birthDate: string;
  deathDate?: string;
  basedIn: string;
  websiteUrl?: string;
  wikipediaUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  isFollowed: boolean;
}

type TAuthorCard = Pick<
  IAuthor,
  'id' | 'firstname' | 'lastname' | 'imageUrl' | 'basedIn' | 'isFollowed'
>;

export type { IAuthor, TAuthorCard };
