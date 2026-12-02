import { API } from '@/utils/api';
import { followArtistPath } from './paths';
import { useMutation } from '@tanstack/react-query';
import type { IArtistFollowResponse } from '@/components/views/artists/types';

const followArtist = async (artistId: string) =>
  await API.post<IArtistFollowResponse>(followArtistPath(artistId));

const useFollowArtist = () =>
  useMutation({
    mutationFn: followArtist,
    mutationKey: ['follow-artist'],
  });

export { useFollowArtist };
