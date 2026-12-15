import 'next-auth';

// Fields added to the session by the credentials provider in
// src/pages/api/auth/[...nextauth].ts.
declare module 'next-auth' {
  interface Session {
    access_token?: string;
    access_token_expiry?: number;
    error?: string;
  }
}
