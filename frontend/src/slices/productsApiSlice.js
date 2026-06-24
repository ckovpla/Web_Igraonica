import { apiSlice } from './apiSlice';
import { PRODUCTS_URL } from '../constants';

export const productsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: ({ keyword = '', category = '' } = {}) => ({
        url: PRODUCTS_URL,
        params: { keyword, category },
      }),
      providesTags: ['Product'],
    }),
    getProductById: builder.query({
      query: (id) => ({ url: `${PRODUCTS_URL}/${id}` }),
      providesTags: ['Product'],
    }),
    createProduct: builder.mutation({
      query: (data) => ({ url: PRODUCTS_URL, method: 'POST', body: data }),
      invalidatesTags: ['Product'],
    }),
    updateProduct: builder.mutation({
      query: (data) => ({ url: `${PRODUCTS_URL}/${data._id}`, method: 'PUT', body: data }),
      invalidatesTags: ['Product'],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({ url: `${PRODUCTS_URL}/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Product'],
    }),
  }),
});

export const {
  useGetProductsQuery, useGetProductByIdQuery,
  useCreateProductMutation, useUpdateProductMutation, useDeleteProductMutation,
} = productsApiSlice;
