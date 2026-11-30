import { API } from '@/utils/api/api.utils';
import type { TParams } from '@/types';
import type { IPicturesResponse, ISearchParams } from '../types';
import { notFound } from 'next/navigation';

const getPictures = async (params: ISearchParams) => {
  'use server';

  try {
    return await API.get<IPicturesResponse>('/pictures', { params: params as TParams });
  } catch (error) {
    notFound();
  }
};

export { getPictures };
