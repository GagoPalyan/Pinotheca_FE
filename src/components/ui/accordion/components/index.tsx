'use client';

import { useState } from 'react';
import { twMerge } from 'tailwind-merge';
import type { IAccordion } from '../types';
import AccordionItem from './AccordionItem';

function Accordion({ items, customClass }: IAccordion) {
  const [openId, setOpenId] = useState<string | null>(null);

  const onToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={twMerge('w-full flex flex-col', customClass)}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={() => onToggle(item.id)}
        />
      ))}
    </div>
  );
}

export default Accordion;
