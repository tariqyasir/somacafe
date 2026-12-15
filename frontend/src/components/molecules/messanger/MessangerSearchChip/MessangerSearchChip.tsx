import classNames from 'classnames';
import cntl from 'cntl';

import { ButtonClose } from '@/components/atoms/buttons/ButtonClose';

export type MessangerSearchChipProps = {
  className?: string;
  onRemove?: () => void;
  name: string;
  image?: string;
};

const rootStyles = cntl`
  messanger-search-chip
  p-8
  border
  rounded-xl
  inline-flex
  items-center
  justify-between
`;

export const MessangerSearchChip = ({
  className,
  onRemove,
  image,
  name,
}: MessangerSearchChipProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex items-center">
        <img
          className="h-[20px] w-[20px] min-w-[20px] rounded-full object-cover mr-8"
          src={image || '/assets/images/profile.jpg'}
          alt="icon"
        />
        <div>{name}</div>
      </div>
      <ButtonClose onClick={onRemove} />
    </div>
  );
};
