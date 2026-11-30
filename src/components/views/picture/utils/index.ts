import { cache } from 'react';
import { API } from '@/utils/api/api.utils';
import type { IPictureDetail } from '../types';
import { TErrorObject } from '@/types';
import { notFound } from 'next/navigation';

const getPicture = cache(async (id: string) => {
  'use server';

  try {
    return await API.get<IPictureDetail>(`/pictures/${id}`);
  } catch (error) {
    if ((error as TErrorObject).status === 404) notFound();
    throw error;
  }
});

export { getPicture };
