/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable no-param-reassign */
// @ts-nocheck
import axios from 'axios';
import moment from 'moment';
import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

function handleError(error) {
  throw new Error(
    error?.response?.data?.message ||
      error?.response?.data?.error ||
      error.toJSON().message
  );
}

async function refreshAccessToken(tokenObject) {
  try {
    // Get a new set of tokens with a refreshToken
    const tokenResponse = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/user/v2/refresh-token?refresh=${tokenObject.refresh_token}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_API_COMMON_TOKEN}`,
        },
      }
    );

    return {
      ...tokenObject,
      access_token: tokenResponse.data.access_token,
      access_token_expiry: tokenResponse.data.access_token_expiry,
      refresh_token: tokenResponse.data.refresh_token,
    };
  } catch (error) {
    return {
      ...tokenObject,
      error: 'RefreshAccessTokenError',
    };
  }
}

const callbacks = {
  jwt: async ({ token, user }) => {
    if (user) {
      const { access_token, access_token_expiry, refresh_token, ...rest } =
        user;
      // This will only be executed at login. Each next invocation will skip this part.
      token.access_token = access_token;
      token.access_token_expiry = access_token_expiry;
      token.refresh_token = refresh_token;
      token.user = rest;
    }

    // If accessTokenExpiry is 10 minutes, we have to refresh token before 10 minutes pass.
    const shouldRefreshTime = Math.round(
      token.access_token_expiry - moment().unix() - 60
    );

    // If the token is still valid, just return it.
    if (shouldRefreshTime > 0) {
      return Promise.resolve(token);
    }

    // If the call arrives after 23 hours have passed, we allow to refresh the token.
    if (token.user.rememberMe || shouldRefreshTime === -60) {
      token = refreshAccessToken(token);
      return Promise.resolve(token);
    }

    return Promise.resolve({ ...token, error: 'RememberMeExpired' });
  },

  session: async ({ session, token }) => {
    // Here we pass accessToken to the client to be used in authentication with your API
    session.access_token = token.access_token;
    session.access_token_expiry = token.access_token_expiry;
    session.error = token.error;
    session.user = {
      ...session.user,
      ...token.user,
    };

    return Promise.resolve(session);
  },
};

const getProfileData = (token: string) => {
  return axios
    .get(`${process.env.NEXT_PUBLIC_API_URL}/user/v2/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => response.data.profile);
};

export default NextAuth({
  providers: [
    CredentialsProvider({
      id: 'login',
      name: 'Login',
      authorize: async (credentials) => {
        const { email, password, rememberMe } = credentials;

        try {
          // Request to sign in
          const user = await axios
            .post(
              `${process.env.NEXT_PUBLIC_API_URL}/login/v1/auth`,
              {
                password,
                username: email,
              },
              {
                headers: {
                  Authorization: `Bearer ${process.env.NEXT_API_COMMON_TOKEN}`,
                },
              }
            )
            .then((response) => response.data);

          const profile = await getProfileData(user.access_token);

          if (user.access_token) {
            return {
              ...profile,
              ...user,
              rememberMe: rememberMe === 'true',
            };
          }

          return null;
        } catch (e) {
          handleError(e);
          return null;
        }
      },
    }),
    CredentialsProvider({
      id: 'register',
      name: 'Register',
      authorize: async (credentials) => {
        const {
          password,
          email,
          username,
          name: userName,
          bio,
          invite_code: inviteCode,
          confirmPassword,
        } = credentials;

        try {
          // Request to sign up
          const user = await axios
            .post(
              `${process.env.NEXT_PUBLIC_API_URL}/login/v1/register`,
              {
                password,
                email,
                username,
                name: userName,
                bio,
                invite_code: inviteCode,
                confirmPassword,
              },
              {
                headers: {
                  Authorization: `Bearer ${process.env.NEXT_API_COMMON_TOKEN}`,
                },
              }
            )
            .then((response) => response.data);

          const profile = await getProfileData(user.access_token);

          if (user.access_token) {
            return {
              ...profile,
              ...user,
              rememberMe: false,
            };
          }

          return null;
        } catch (e) {
          handleError(e);
          return null;
        }
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks,
});
