import classNames from 'classnames';

import ViewerIcon from '@/assets/icons/viewer.svg';

export type ViewerCountProps = {
  viewersCount: number | null;
};

export const ViewerCount = ({ viewersCount }: ViewerCountProps) => {
  return (
    <div
      className={classNames(
        'flex gap-8 w-fit',
        'px-3 py-1',
        'text-white bg-primary rounded-xl'
      )}
    >
      Live: {viewersCount || 0}
      <ViewerIcon className="w-[16px] h-[16px] fill-white dark:fill-white" />
    </div>
  );
};
