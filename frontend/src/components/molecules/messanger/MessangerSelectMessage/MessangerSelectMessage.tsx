import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import paths from '@/utils/constants/paths.constants';

export type MessangerSelectMessageProps = {
  className?: string;
};

const rootStyles = cntl`
  messanger-select-message
  flex
  w-full
  h-full
  justify-center
  items-center
`;

export const MessangerSelectMessage = ({
  className,
}: MessangerSelectMessageProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="max-w-[250px] text-center space-y-24">
        <div className="font-bold text-xl">
          You don&apos;t have a message selected
        </div>
        <div className="text-sm">
          Choose one from your existing messages, or start a new one.
        </div>
        <Button to={paths.messageSearch}>New message</Button>
      </div>
    </div>
  );
};
