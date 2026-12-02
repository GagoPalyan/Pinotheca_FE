import Image from '@/components/ui/image';

interface IProps {
  imageUrl: string;
  firstname: string;
  lastname: string;
}

function CardImage({ imageUrl, firstname, lastname }: IProps) {
  const title = `${firstname} ${lastname}`;

  return (
    <Image priority src={imageUrl} alt={title} width={800} height={1200} customClass="aspect-3/4" />
  );
}

export default CardImage;
