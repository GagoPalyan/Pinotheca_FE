enum Artists {
  PICTURES = '/authors',
}

const followArtistPath = (id: string) => `${Artists.PICTURES}/${id}/follow`;

export { Artists, followArtistPath };
