import { apiSlice } from './apiSlice';
import { BOOKINGS_URL } from '../constants';

export const bookingsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createPaymentIntent: builder.mutation({
      query: (data) => ({ url: `${BOOKINGS_URL}/create-payment-intent`, method: 'POST', body: data }),
    }),
    createBooking: builder.mutation({
      query: (data) => ({ url: BOOKINGS_URL, method: 'POST', body: data }),
      invalidatesTags: ['Booking', 'Computer'],
    }),
    getMyBookings: builder.query({
      query: () => ({ url: `${BOOKINGS_URL}/my` }),
      providesTags: ['Booking'],
    }),
    getAllBookings: builder.query({
      query: () => ({ url: BOOKINGS_URL }),
      providesTags: ['Booking'],
    }),
    endBooking: builder.mutation({
      query: (id) => ({ url: `${BOOKINGS_URL}/${id}/end`, method: 'PUT' }),
      invalidatesTags: ['Booking', 'Computer'],
    }),
    deleteBooking: builder.mutation({
      query: (id) => ({ url: `${BOOKINGS_URL}/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Booking'],
    }),
  }),
});

export const {
  useCreatePaymentIntentMutation, useCreateBookingMutation, useGetMyBookingsQuery,
  useGetAllBookingsQuery, useEndBookingMutation, useDeleteBookingMutation,
} = bookingsApiSlice;
