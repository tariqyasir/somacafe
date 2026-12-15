import axios from 'axios';
import { toast } from 'react-toastify';

import { BroadcastStream } from '@/utils/constants/types/broadcastStream.types';
import { StreamTypes } from '@/utils/constants/types/stream.types';
import { StreamStatistics } from '@/utils/constants/types/streamStatistics.types';

import api from './api';

const url = process.env.NEXT_PUBLIC_STREAM_API_URL;
const restUrl = 'rest/v2/broadcasts';

const getLiveStreams = async (page: number) => {
  let path = '/stream/v1/following';

  if (page > 1) {
    path += `?page=${page}`;
  }

  const { data } = await api.get<StreamTypes[]>(path);

  return data;
};

const getLiveStreamsCount = async () => {
  const path = '/stream/v1/following/count';
  const { data } = await api.get<number>(path);

  return data;
};

const getLiveStreamViewersCount = async (streamId: string) => {
  const path = `${url}/${restUrl}/${streamId}/broadcast-statistics`;
  const { data } = await axios.get<StreamStatistics>(path);
  const count = data.totalWebRTCWatchersCount;

  return count < 0 ? 0 : count;
};

const broadcastMultistream = async (
  type: string,
  rtmpUrl: string,
  streamKey: string,
  streamId: string
) => {
  const path = `${url}/${restUrl}/${streamId}/rtmp-endpoint`;
  const rtmpPath = `${rtmpUrl}/${streamKey}`;
  const bodyData = {
    status: 'broadcasting',
    type,
    rtmpUrl: rtmpPath,
    endpointServiceId: streamId,
  };
  const { data } = await axios.post<BroadcastStream>(path, bodyData);

  if (data.success === true) {
    toast('success', { type: 'success' });
    return 'success';
  }
  toast(data.message ? data.message : 'Connect Failed', { type: 'error' });
  return 'failed';
};

const stopBroadcastMultistream = async (streamId: string) => {
  const path = `${url}/${restUrl}/${streamId}/rtmp-endpoint`;
  const { data } = await axios.delete(path);
  console.log(data);
};

const service = {
  getLiveStreams,
  getLiveStreamsCount,
  getLiveStreamViewersCount,
  broadcastMultistream,
  stopBroadcastMultistream,
};

export default service;
