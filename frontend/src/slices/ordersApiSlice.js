import { apiSlice } from './apiSlice';
import { ORDERS_URL } from '../constants';

export const ordersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createOrderPaymentIntent: builder.mutation({
      query: (data) => ({ url: `${ORDERS_URL}/create-payment-intent`, method: 'POST', body: data }),
    }),
    createOrder: builder.mutation({
      query: (data) => ({ url: ORDERS_URL, method: 'POST', body: data }),
      invalidatesTags: ['Order'],
    }),
    getMyOrders: builder.query({
      query: () => ({ url: `${ORDERS_URL}/my` }),
      providesTags: ['Order'],
    }),
    getOrderById: builder.query({
      query: (id) => ({ url: `${ORDERS_URL}/${id}` }),
      providesTags: ['Order'],
    }),
    getOrders: builder.query({
      query: () => ({ url: ORDERS_URL }),
      providesTags: ['Order'],
    }),
    deliverOrder: builder.mutation({
      query: (id) => ({ url: `${ORDERS_URL}/${id}/deliver`, method: 'PUT' }),
      invalidatesTags: ['Order'],
    }),
  }),
});

export const {
  useCreateOrderPaymentIntentMutation, useCreateOrderMutation, useGetMyOrdersQuery,
  useGetOrderByIdQuery, useGetOrdersQuery, useDeliverOrderMutation,
} = ordersApiSlice;
