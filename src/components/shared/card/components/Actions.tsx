'use client';

import Icon from '../../icon';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { TErrorObject } from '@/types';
import { useCartPicture, useLikePicture } from '@/hooks/api/gallery';
import { useTranslations } from 'next-intl';

interface IProps {
  id: string;
  price: string;
  isSold: boolean;
  isLiked: boolean;
  isInCart: boolean;
}

function CardActions({ id, price, isSold, isLiked, isInCart }: IProps) {
  const t = useTranslations('picture');

  const [liked, setLiked] = useState<boolean>(isLiked);
  const [inCart, setInCart] = useState<boolean>(isInCart);

  const { mutateAsync: handleLikePicture } = useLikePicture();
  const { mutateAsync: handleAddToCartPicture } = useCartPicture();

  const handleLike = async () => {
    try {
      const { liked } = await handleLikePicture(id);
      setLiked(liked);
    } catch (error) {
      toast.error((error as TErrorObject).message);
    }
  };

  const handleAddToCart = async () => {
    try {
      const { isInCart } = await handleAddToCartPicture(id);
      setInCart(isInCart);
    } catch (error) {
      toast.error((error as TErrorObject).message);
    }
  };

  return (
    <div className="w-full flex items-center justify-between">
      <span className="base-normal">{isSold ? t('sold') : `$${price}`}</span>
      <div className="flex items-center gap-2">
        <Icon
          name={liked ? 'favorites-filled' : 'favorites'}
          color="var(--color-primary-600)"
          handleClick={handleLike}
        />
        {!isSold && (
          <Icon
            name={inCart ? 'cart-filled' : 'cart'}
            color="var(--color-primary-600)"
            handleClick={handleAddToCart}
          />
        )}
      </div>
    </div>
  );
}

export default CardActions;
