import classNames from 'classnames';
import cntl from 'cntl';

import { Link } from '@/components/atoms/common/Link';
import paths from '@/utils/constants/paths.constants';
import { kFormatter } from '@/utils/helpers/kFormatter';
import { pluralize } from '@/utils/helpers/pluralize';

export type ItemTrendProps = {
  className?: string;
  name?: string;
  count: number;
  id: string;
};

const rootStyles = cntl`
  item-trend
  block
`;

export const ItemTrend = ({ className, name, count, id }: ItemTrendProps) => {
  return (
    <Link
      to={paths.searchLatest(id, true)}
      className={classNames(rootStyles, className)}
    >
      <div className="hover:bg-gray-100 dark:hover:bg-dark-lighten cursor-pointer p-2 text-grey">
        <div className="font-bold text-primary">#{name}</div>
        <div className="italic ">
          {kFormatter(count)} {pluralize(count, 'post')}
        </div>
      </div>
    </Link>
  );
};
