import { parseHTML } from './parseHTML.helpers';
import { PostTypes } from '../constants/types/post.types';

export const extractLiveStreamIdFromPost = (post: PostTypes) => {
  const { post: content, links_meta: linksMeta } = post;
  const iframeElement = parseHTML(content, linksMeta) as any;
  const streamPlayPath: string = iframeElement.props.src;

  const streamId = streamPlayPath.split('name=')[1];

  return streamId || '';
};
