import classNames from 'classnames';
import cntl from 'cntl';
import { toast } from 'react-toastify';

import IconCopy from '@/assets/icons/copy.svg';
import { Button } from '@/components/atoms/buttons/Button';
import paths from '@/utils/constants/paths.constants';
import { copyToClipboard } from '@/utils/helpers/copyToClipboard';

export type ShareActionsProps = {
  className?: string;
  username: string;
  postId: string;
};

const rootStyles = cntl`
  share-actions
`;

export const ShareActions = ({
  className,
  username,
  postId,
}: ShareActionsProps) => {
  const url = `${window.location.origin}${paths.post(username, postId)}`;
  return (
    <div className={classNames(rootStyles, className)}>
      <Button
        category="dropdownbutton"
        size="sm"
        className="w-full"
        onClick={() => {
          copyToClipboard(url);
          toast('Link copied', { type: 'success' });
        }}
        iconBefore={<IconCopy />}
      >
        Copy Link
      </Button>
    </div>
  );
};
