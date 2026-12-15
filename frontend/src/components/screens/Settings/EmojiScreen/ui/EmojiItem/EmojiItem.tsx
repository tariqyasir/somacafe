import { ReactNode, useState } from 'react';

import classNames from 'classnames';
import parse from 'html-react-parser';

import { ButtonClose } from '@/components/atoms/buttons/ButtonClose';
import { Spinner } from '@/components/atoms/common/Spinner';
import { useEmojiActions } from '@/query/useEmoji';

export type EmojiItemProps = {
  className?: string;
  children?: string | ReactNode;
  char: string;
  name: string;
};

function parseEmoji(char: string) {
  return parse(char, {
    replace: (domNode: any) => {
      if (domNode.name === 'img') {
        return (
          <img
            className="w-[30px] h-[30px] object-contain"
            src={domNode.attribs.src}
            alt={domNode.attribs.alt}
          />
        );
      }

      return domNode;
    },
  });
}

export const EmojiItem = ({ className, char, name }: EmojiItemProps) => {
  const [loading, setLoading] = useState(false);
  const { remove } = useEmojiActions();
  return (
    <div
      className={classNames(
        'w-[75px] h-[75px] relative bg-white rounded-[15px] pt-[16px] flex items-center justify-center',
        className
      )}
    >
      <div>{parseEmoji(char)}</div>

      {loading ? (
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-dark/30 rounded-[15px]">
          <Spinner />
        </div>
      ) : (
        <ButtonClose
          className="absolute top-0 right-0 z-1"
          onClick={async () => {
            setLoading(true);
            await remove.mutate(name);
            setLoading(false);
          }}
        />
      )}
    </div>
  );
};
