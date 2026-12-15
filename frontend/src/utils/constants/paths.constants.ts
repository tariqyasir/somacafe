// Use camelCase, it's more readable
const paths = {
  home: '/',
  login: '/login/',
  logout: '/logout/',
  forgot: '/reset',
  forgotCode: '/reset/confirm',
  reset: '/reset/confirm',
  profile: '/profile',
  aboutUs: '/about-us',
  helpcentercategory: '/helpcenter/helpcenter-categories',
  termsOfService: '/terms-of-service',
  privacyPolicy: '/privacy-policy',
  notifications: '/notifications/',
  notificationmentions: '/notification-mentions/',
  messages: '/messaging/',
  explore: '/explore/',
  pricing: '/pricing',
  contactus: '/contact-us',
  news: '/news',

  copyright: '/copyright',
  affiliate: '/affiliate',
  termsofsale: '/terms-of-sale',
  californiaprivacypolicy: '/california-privacy-policy',

  settingsmutedusers: '/settings/muted-users',
  settingsblockedusers: '/settings/blocked-users',
  settingsNotifications: '/settings/notifications',
  settingsPayments: '/settings/payments',
  settingsStreaming: '/settings/streaming',
  settingsBugReport: '/settings/bug-report',
  settingsEmoji: '/settings/emoji',
  youraccount: '/settings/your-account',
  privacyandsettings: '/settings/privacy-and-safety',
  mystyle: '/settings/my-style',
  transactions: '/settings/transactions',
  membertipsetup: '/settings/membertips',

  profilereplies: '/profile/replies',
  profilelikes: '/profile/likes',
  profilemedia: '/profile/media',
  profilestreams: '/profile/streams',
  profilefollowing: '/profile/following',
  profilefollower: '/profile/followers',

  searchphotos: '/search/photos',
  searchvideo: '/search/video',
  postdetail: '/post-detail',

  helpcenterauthentication: '/helpcenter/authentication',
  helpcenterposting: '/helpcenter/posting',
  helpcenterprofile: '/helpcenter/profile',
  helpcentersettings: '/helpcenter/settings',
  helpcentermessaging: '/helpcenter/messaging',
  helpcenternotifications: '/helpcenter/notifications',
  helpcenterstreaming: '/helpcenter/streaming',
  helpcenterinvitefriends: '/helpcenter/invite-friends',
  helpcenterbugs: '/helpcenter/reporting-bug',

  streampayments: '/streaming/payments',
  streambilling: '/streaming/billing',
  streamhome: '/streaming/home',
  streamstart: '/streaming/start-streaming/',

  searchPeople: (value: any) => {
    return `/search/people?q=${encodeURIComponent(value)}`;
  },
  searchTop: (value: any) => {
    return `/search/top?q=${encodeURIComponent(value)}`;
  },
  searchLatest: (value: any, addHash?: boolean) => {
    return `/search/latest?q=${addHash ? '%23' : ''}${encodeURIComponent(
      value
    )}`;
  },
  searchImages: (value: any) => {
    return `/search/images?q=${encodeURIComponent(value)}`;
  },
  message: (value: string) => {
    return `/messaging/${value}`;
  },
  roomInfo: (value: string) => {
    return `/messaging/${value}/info`;
  },
  messageSearch: '/messaging/search',
  createPrivateRoom: (userId: string) => {
    return `/messaging/create/${userId}`;
  },
  user: (id: string) => `/u/${id}`,
  userReplies: (id: string) => `/u/${id}/replies`,
  userLikes: (id: string) => `/u/${id}/likes`,
  userMedia: (id: string) => `/u/${id}/media`,
  userStreams: (id: string) => `/u/${id}/streams`,
  userFollowing: (id: string) => `/u/${id}/following`,
  userFollowers: (id: string) => `/u/${id}/followers`,

  post: (userId: string, postId: string) => {
    return `/u/${userId}/status/${postId}`;
  },
  postQuotes: (userId: string, postId: string) => {
    return `/u/${userId}/status/${postId}/quotes`;
  },
  messageSettings: '/messaging/settings',
  connect: '/i/connect_people',
  trends: '/i/trends',

  // Admin Paths
  dashboard: '/admin/dashboard',
  userlist: '/admin/user-list',

  donationstosoma: '/admin/donations-to-soma',
  helpcenter: '/admin/help-center',
  livestreamingregistration: '/admin/live-streaming-registration',
  livestreamingsetup: '/admin/live-streaming-setup',
  membertips: '/admin/member-tips',
  reportedusers: '/admin/reported-users',
  somacointtransactions: '/admin/soma-coin-transactions',
  somacoinpurchases: '/admin/soma-coin-purchases',
  invite: '/invite',
  register: '/register',
};

export default paths;
