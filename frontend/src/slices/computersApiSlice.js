import { apiSlice } from './apiSlice';
import { COMPUTERS_URL } from '../constants';

export const computersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getComputers: builder.query({
      query: () => ({ url: COMPUTERS_URL }),
      providesTags: ['Computer'],
    }),
    createComputer: builder.mutation({
      query: (data) => ({ url: COMPUTERS_URL, method: 'POST', body: data }),
      invalidatesTags: ['Computer'],
    }),
    updateComputer: builder.mutation({
      query: ({ id, ...data }) => ({ url: `${COMPUTERS_URL}/${id}`, method: 'PUT', body: data }),
      invalidatesTags: ['Computer'],
    }),
    deleteComputer: builder.mutation({
      query: (id) => ({ url: `${COMPUTERS_URL}/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Computer'],
    }),
  }),
});

export const {
  useGetComputersQuery, useCreateComputerMutation,
  useUpdateComputerMutation, useDeleteComputerMutation,
} = computersApiSlice;
