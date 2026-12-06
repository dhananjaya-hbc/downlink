import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { getToken, saveToken } from './tokenStorage';
import { setUser } from './authSlice';
import type { LoginInput, RegisterInput } from './schemas';

// Shape of DummyJSON's POST /auth/login response (only fields we use)
interface LoginResponse {
  id: number;
  username: string;
  firstName: string;
  accessToken: string;
}

// Shape of GET /auth/me (only fields we use)
interface MeResponse {
  id: number;
  username: string;
  firstName: string;
}

// We send everything except confirmPassword (that field is only for the form)
export type RegisterPayload = Omit<RegisterInput, 'confirmPassword'>;

interface RegisterResponse {
  id: number;
  username: string;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
    // Runs before every request: attach the token from SecureStore if we have one
    prepareHeaders: async (headers) => {
      const token = await getToken();
      if (token) headers.set('Authorization', `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // "Who am I?" Used at startup to check that the saved token is still valid.
    getMe: builder.query<MeResponse, void>({ query: () => '/auth/me' }),
    // DummyJSON only SIMULATES this: it replies "created" but does not save the user.
    register: builder.mutation<RegisterResponse, RegisterPayload>({
      query: (body) => ({ url: '/users/add', method: 'POST', body }),
    }),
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

export const { useLoginMutation, useRegisterMutation } = authApi;
