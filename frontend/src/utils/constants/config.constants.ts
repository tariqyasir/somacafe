const config = {
  site_name: 'Soma Cafe',
  title: 'Soma Cafe',
  description: 'The Livestreaming Revolution',
  locale: 'en',
  maxPostCharacters: 360,
  errorMessage: 'Something went wrong',
  liveStreamsLimitDefault: 6,
  // Live video needs a self-hosted WebRTC media server; without one, the
  // go-live entry points are hidden.
  streamingEnabled: Boolean(process.env.NEXT_PUBLIC_STREAM_API_URL),
};

export default config;
