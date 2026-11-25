import useSWR from 'swr';
import axios from 'axios';
import { useMemo } from 'react';

import { fetcher, endpoints } from 'src/utils/axios';
import { logger } from 'src/utils/logger';

const API_KEY = import.meta.env.VITE_API_BASE_URL;

// ----------------------------------------------------------------------

const swrOptions = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
};

// ----------------------------------------------------------------------

export function useGetProducts() {
  const url = endpoints.product.list;

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, swrOptions);

  const memoizedValue = useMemo(
    () => ({
      products: data?.products || [],
      productsLoading: isLoading,
      productsError: error,
      productsValidating: isValidating,
      productsEmpty: !isLoading && !data?.products.length,
    }),
    [data?.products, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

export function useGetProduct(productId) {
  const url = productId ? [endpoints.product.details, { params: { productId } }] : '';

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, swrOptions);

  const memoizedValue = useMemo(
    () => ({
      product: data?.product,
      productLoading: isLoading,
      productError: error,
      productValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

export function useSearchProducts(query) {
  const url = query ? [endpoints.product.search, { params: { query } }] : '';

  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, {
    ...swrOptions,
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.results || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty: !isLoading && !data?.results.length,
    }),
    [data?.results, error, isLoading, isValidating]
  );

  return memoizedValue;
}


// export const fetchAiAssistantApi = async (payload) => {
//   try {
//       const access_token = localStorage.getItem('jwt_access_token');
      // logger.log("payload", payload)
//       logger.log("access_token", access_token)
//       // const finalHeading = { payload };
//       const response = await axios.post(
//       `${endpoints.aiAssistant.blogTopicIdeas}`,
//       payload,
//       {
//           headers: {
//               'Content-Type': 'application/json',
//               'Authorization': `Bearer ${access_token}`
//           },

//       }
//       );
//       logger.log("response", response)
      
//       return response;
//   }
//   catch (error) {
//       logger.error('Error during fetch ai assistant:', error);
//       throw error;
//   }
// }


export const fetchAiAssistantApi = async (payload,apiEndPoint) => {
  
  try {
    const access_token = localStorage.getItem('jwt_access_token');
    // logger.log("payload", payload);
    // logger.log("access_token", access_token);

    const response = await axios.post(
      `${API_KEY}${apiEndPoint}`,
      payload,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${access_token}`
        }
      }
    );
    // logger.log("response", response);

    return response;
  } catch (error) {
    // logger.error('Error during fetch ai assistant:', error);
    throw error;
  }
};