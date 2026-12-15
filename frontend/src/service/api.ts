/* eslint-disable no-param-reassign */
import axios from 'axios';
import { getSession } from 'next-auth/react';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

const getToken = async () => {
  const session = await getSession();
  return session?.access_token;
};

api.interceptors.request.use(async (config: any) => {
  const currentToken = await getToken();

  // Anonymous requests fall back to the API client token: base64 of
  // API_AUTH_LOGIN:API_AUTH_PASSWORD from the backend's .env.
  const token =
    config.headers.token ||
    currentToken ||
    process.env.NEXT_PUBLIC_API_COMMON_TOKEN ||
    '';

  delete config.headers.token;

  config.headers.common = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/x-www-form-urlencoded',
  };

  return config;
});

export default api;
