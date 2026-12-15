import classNames from 'classnames';
import cntl from 'cntl';

import IconUndo from '@/assets/icons/delete.svg';
import IconQuote from '@/assets/icons/posts.svg';
import IconRepost from '@/assets/icons/repost.svg';
import { Button } from '@/components/atoms/buttons/Button';

export type RePostActionsProps = {
  className?: string;
  onRepost?: () => void;
  onQuote?: () => void;
  onUndoRepost: () => void;
  isReposted?: boolean;
};

const rootStyles = cntl`
  re-post-actions
`;

export const RePostActions = ({
  className,
  onRepost,
  onQuote,
  onUndoRepost,
  isReposted,
}: RePostActionsProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <Button
        category="dropdownbutton"
        size="sm"
        className="w-full"
        onClick={isReposted ? onUndoRepost : onRepost}
        iconBefore={isReposted ? <IconUndo /> : <IconRepost />}
      >
        {isReposted ? 'Undo repost' : 'Re-post'}
      </Button>
      <Button
        category="dropdownbutton"
        size="sm"
        className="w-full"
        onClick={onQuote}
        iconBefore={<IconQuote />}
      >
        Quote post
      </Button>
    </div>
  );
};
