'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';
import { TErrorObject } from '@/types';
import Button from '@/components/ui/button';
import { useFollowArtist } from '@/hooks/api/artists/follow';

interface IProps {
  id: string;
  isFollowed: boolean;
}

function CardActions({ id, isFollowed }: IProps) {
  const [followed, setFollowed] = useState<boolean>(isFollowed);

  const { mutateAsync } = useFollowArtist();

  const handleFollow = async () => {
    try {
      const { followed } = await mutateAsync(id);
      setFollowed(followed);
    } catch (error) {
      toast.error((error as TErrorObject).message);
    }
  };

  return (
    <Button
      appendIcon={followed ? 'check' : 'plus'}
      variant={!followed ? 'primary' : 'secondary'}
      customClass="w-fit h-fit"
      size="small"
      handleClick={handleFollow}
    >
      <span className="base-normal">{followed ? 'Unfollow' : 'Follow'}</span>
    </Button>
  );
}

export default CardActions;
