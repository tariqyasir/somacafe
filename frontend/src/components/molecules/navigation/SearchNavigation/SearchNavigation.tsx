import classNames from 'classnames';
import cntl from 'cntl';
import { useRouter } from 'next/router';

import { Button } from '@/components/atoms/buttons/Button';
import paths from '@/utils/constants/paths.constants';

export type SearchNavigationProps = {
  className?: string;
  active?: 'latest' | 'people' | 'photos';
};

const rootStyles = cntl`
  search-navigation
  flex
  w-full
`;

export const SearchNavigation = ({
  className,
  active,
}: SearchNavigationProps) => {
  const { query } = useRouter();

  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row w-full md:space-x-1">
        <div className="w-1/3">
          <Button
            category={active === 'latest' ? 'tertiaryactive' : 'tertiary'}
            isDisabled={active === 'latest'}
            to={paths.searchLatest(query.q)}
            className="mb-auto"
          >
            Latest
          </Button>
        </div>
        <div className="w-1/3">
          <Button
            category={active === 'people' ? 'tertiaryactive' : 'tertiary'}
            isDisabled={active === 'people'}
            to={paths.searchPeople(query.q)}
          >
            People
          </Button>
        </div>
        <div className="w-1/3">
          <Button
            category={active === 'photos' ? 'tertiaryactive' : 'tertiary'}
            isDisabled={active === 'photos'}
            to={paths.searchImages(query.q)}
          >
            Photos
          </Button>
        </div>
      </div>
    </div>
  );
};
