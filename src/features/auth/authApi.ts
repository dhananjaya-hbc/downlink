import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { saveToken } from './tokenStorage';
import { setUser } from './authSlice';
import type { LoginInput } from './schemas';

// Shape of DummyJSON's POST /auth/login response (only fields we use)
interface LoginResponse {
  id: number;
  username: string;
  firstName: string;
  accessToken: string;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginInput>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      // Runs when the request starts; we wait for it to succeed, then
      // store the token securely and keep the user in memory.
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          await saveToken(data.accessToken);
          dispatch(
            setUser({ id: data.id, username: data.username, firstName: data.firstName }),
          );
        } catch {
          // Failure is reported to the screen through the mutation's `error`
        }
      },
    }),
  }),
});

export const { useLoginMutation } = authApi;
