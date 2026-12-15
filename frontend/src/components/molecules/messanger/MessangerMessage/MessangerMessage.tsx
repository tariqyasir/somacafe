import { useEffect, useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import moment from 'moment';

import IconDeletePost from '@/assets/icons/delete.svg';
import IconEllipsis from '@/assets/icons/ellipsis.svg';
import IconEditPosts from '@/assets/icons/posts.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import { Link } from '@/components/atoms/common/Link';
import { PostURLPreview } from '@/components/molecules/posts/PostURLPreview';
import api from '@/service/api';
import paths from '@/utils/constants/paths.constants';
import { parseHTMLMessages } from '@/utils/helpers/parseHTMLMessages';

import { Dropdown } from '../../common/Dropdown';

export type MessangerMessageProps = {
  className?: string;
  id: string;
  mine: boolean;
  userName: string;
  name?: string;
  userImage: string;
  message: string;
  sentAt?: string;
  seen?: boolean;
  onRemove?: () => void;
  onEdit?: () => void;
};

const rootStyles = cntl`
  messanger-message
  max-w-[400px]
  w-full
  flex
`;

const extractUrls = (text: string): string[] => {
  const urlRegex =
    /(?:<a [^>]*?href=(['"])(https?:\/\/[^\s'"]+)\1[^>]*?>|https?:\/\/[^\s'"]+)/g;
  const matches = text.match(urlRegex) || [];

  const extractedUrls = matches.map((match) => {
    const urlMatch = match.match(/href=(['"])?(https?:\/\/[^\s'"]+)(\1|>)/);
    return urlMatch ? urlMatch[2] : undefined;
  });

  return extractedUrls.filter(Boolean) as string[];
};

export const MessangerMessage = ({
  className,
  mine,
  userName,
  name,
  userImage,
  message,
  sentAt,
  onRemove,
  onEdit,
  seen,
}: MessangerMessageProps) => {
  const [date, setDate] = useState('time');
  const [metadata, setMetadata] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const RootImage = mine ? 'div' : Link;

  useEffect(() => {
    const fetchData = async () => {
      const urls = await extractUrls(message);
      if (urls.length > 0) {
        setLoading(true);
        try {
          const metadataPromises = urls.map((url) =>
            api.get(
              `${process.env.NEXT_PUBLIC_API_URL}/post/v2/meta-links?url=${url}`
            )
          );
          const metadataList = await Promise.all(metadataPromises);
          const metadataArray = metadataList.map(
            (response) => response.data.meta
          );
          setMetadata(metadataArray);
        } catch (error: any) {
          console.error(new Error(error.message));
          setErrorMessage('Metadata Not available');
        } finally {
          setLoading(false);
        }
      } else {
        setMetadata(null);
      }
    };
    const yesterday = moment().subtract(1, 'days');
    const current = moment(sentAt);

    if (current.isBefore(yesterday)) {
      setDate(current.format('llll'));
    } else {
      setDate(current.format('HH:mm'));
    }
    fetchData();
  }, [message, sentAt]);

  return (
    <div
      className={classNames(
        rootStyles,
        mine ? 'ml-auto text-right justify-end' : 'mr-auto text-left',
        className
      )}
    >
      <div className="flex items-start group">
        {!mine && (
          <RootImage to={paths.user(userName)}>
            <img
              className={classNames(
                'h-[36px] w-[36px] min-w-[36px] object-cover rounded-full mr-8'
              )}
              title={name}
              src={userImage || '/assets/images/profile.jpg'}
              alt={userName}
            />
          </RootImage>
        )}

        <div className="flex flex-col">
          <div
            className={classNames(
              'group flex items-center  space-x-8',
              mine && 'justify-end'
            )}
          >
            {mine && (
              <Dropdown
                header="Message actions"
                trigger={<ButtonIcon icon={<IconEllipsis />} />}
              >
                <Button
                  category="dropdownbutton"
                  size="sm"
                  className="w-full"
                  onClick={onRemove}
                  iconBefore={<IconDeletePost />}
                >
                  Delete message
                </Button>
                <Button
                  category="dropdownbutton"
                  size="sm"
                  className="w-full"
                  onClick={onEdit}
                  iconBefore={<IconEditPosts />}
                >
                  Edit message
                </Button>
              </Dropdown>
            )}

            <div
              className={classNames(
                'max-w-[400px] min-h-[37px] py-8 px-10 text-14',
                mine
                  ? 'ml-auto bg-primary rounded-l-xl rounded-tr-lg text-white'
                  : 'bg-gray-200 rounded-r-xl rounded-tl-lg text-dark'
              )}
            >
              {loading && <p>Loading metadata...</p>}
              {errorMessage && <p>Error: {errorMessage}</p>}
              {metadata &&
                metadata.map((meta: any, index: number) => (
                  <PostURLPreview
                    key={index}
                    image={meta.image || ''}
                    description={meta.description || ''}
                    title={meta.title || ''}
                    url={meta.url || ''}
                    mediaType={meta.mediaType || ''}
                    website={meta.website || ''}
                    videoUrl={meta.videoUrl || ''}
                  />
                ))}
              {parseHTMLMessages(message, mine)}
            </div>
          </div>
          <div className="text-10 text-dark-50 dark:text-white-50">
            {date} {seen && <span>Seen</span>}
          </div>
        </div>
      </div>
    </div>
  );
};
