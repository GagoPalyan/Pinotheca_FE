import { API } from '@/utils/api';
import type { IPicturesResponse, ISearchParams } from '../../gallery';
import { notFound } from 'next/navigation';
import type { TParams } from '@/types';

const getArtists = async (params: ISearchParams) => {
  'use server';

  try {
    return await API.get<IPicturesResponse>('/authors', { params: params as TParams });
  } catch (error) {
    notFound();
  }
};

export { getArtists };
