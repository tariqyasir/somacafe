import classNames from 'classnames';
import cntl from 'cntl';

import IconWhoToFollow from '@/assets/icons/whotofollow.svg';
import { ShowMoreButton } from '@/components/atoms/buttons/ShowMoreButton';
import { Spinner } from '@/components/atoms/common/Spinner';
import { Title } from '@/components/atoms/common/Title';
import { BlockUserQuery } from '@/components/molecules/blocks/BlockUser';
import { useWhoToFollow } from '@/query/useWhoToFollow';
import paths from '@/utils/constants/paths.constants';

export type WhoToFollowProps = {
  className?: string;
  active?: 'follow' | 'unfollow';
  data: any;
};

const rootStyles = cntl`
  who-to-follow
  flex-row
  w-full
`;

export const WhoToFollow = ({ className, data }: WhoToFollowProps) => {
  if (data && data.length === 0) return null;

  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row">
        <div className="flex flex-row p-12 w-full">
          <Title icon={<IconWhoToFollow />}>Who To Follow</Title>
        </div>
      </div>
      <div className="p-12 space-y-8">
        {!data ? (
          <Spinner />
        ) : (
          data.map((item: any) => {
            return (
              <BlockUserQuery
                image={item.ava_src}
                username={item.displayName}
                key={item.id}
                name={item.username}
                id={item.id}
                isFollow
                isFollowing={item.isFollowed}
              />
            );
          })
        )}
      </div>

      <div className="mt-12">
        <ShowMoreButton to={paths.connect} />
      </div>
    </div>
  );
};

const WithQuery = () => {
  const { data } = useWhoToFollow();
  const items = data?.pages[0]?.data.slice(0, 3);

  return <WhoToFollow data={items} />;
};

export default WithQuery;
