import { apiSlice } from './apiSlice';
import { REVIEWS_URL } from '../constants';

export const reviewsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getReviews: builder.query({
      query: ({ type = '' } = {}) => ({ url: REVIEWS_URL, params: { type } }),
      providesTags: ['Review'],
    }),
    createReview: builder.mutation({
      query: (data) => ({ url: REVIEWS_URL, method: 'POST', body: data }),
      invalidatesTags: ['Review'],
    }),
    deleteReview: builder.mutation({
      query: (id) => ({ url: `${REVIEWS_URL}/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Review'],
    }),
  }),
});

export const { useGetReviewsQuery, useCreateReviewMutation, useDeleteReviewMutation } = reviewsApiSlice;
