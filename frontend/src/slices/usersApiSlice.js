import { apiSlice } from './apiSlice';
import { USERS_URL } from '../constants';

export const usersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (data) => ({ url: `${USERS_URL}/auth`, method: 'POST', body: data }),
    }),
    register: builder.mutation({
      query: (data) => ({ url: USERS_URL, method: 'POST', body: data }),
    }),
    logout: builder.mutation({
      query: () => ({ url: `${USERS_URL}/logout`, method: 'POST' }),
    }),
    getProfile: builder.query({
      query: () => ({ url: `${USERS_URL}/profile` }),
      providesTags: ['User'],
    }),
    updateProfile: builder.mutation({
      query: (data) => ({ url: `${USERS_URL}/profile`, method: 'PUT', body: data }),
      invalidatesTags: ['User'],
    }),
    deleteProfile: builder.mutation({
      query: () => ({ url: `${USERS_URL}/profile`, method: 'DELETE' }),
    }),
    getUsers: builder.query({
      query: () => ({ url: USERS_URL }),
      providesTags: ['User'],
    }),
    deleteUser: builder.mutation({
      query: (id) => ({ url: `${USERS_URL}/${id}`, method: 'DELETE' }),
      invalidatesTags: ['User'],
    }),
    updateUser: builder.mutation({
      query: (data) => ({ url: `${USERS_URL}/${data._id}`, method: 'PUT', body: data }),
      invalidatesTags: ['User'],
    }),
  }),
});

export const {
  useLoginMutation, useRegisterMutation, useLogoutMutation,
  useGetProfileQuery, useUpdateProfileMutation, useDeleteProfileMutation,
  useGetUsersQuery, useDeleteUserMutation, useUpdateUserMutation,
} = usersApiSlice;
