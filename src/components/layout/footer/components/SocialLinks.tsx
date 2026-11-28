import Image from 'next/image';

function SocialLinks() {
  return (
    <div className="flex items-center gap-4">
      <a href="https://www.facebook.com/yourpage" target="_blank" rel="noopener noreferrer">
        <Image src="/icons/facebook.svg" alt="Facebook" width={24} height={24} />
      </a>
      <a href="https://www.instagram.com/yourpage" target="_blank" rel="noopener noreferrer">
        <Image src="/icons/instagram.svg" alt="Instagram" width={24} height={24} />
      </a>
    </div>
  );
}

export default SocialLinks;
