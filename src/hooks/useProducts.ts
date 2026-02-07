
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../api/axios';
import { API_ENDPOINTS } from '../api/endpoints';
import type { Product, ProductFilters } from '../types';

export const QUERY_KEYS = {
  PRODUCTS: 'products',
  PRODUCT: 'product',
  CATEGORIES: 'categories',
} as const;

export const useProducts = (filters?: ProductFilters) => {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, filters],
    queryFn: async (): Promise<Product[]> => {
      let url: string = API_ENDPOINTS.PRODUCTS.LIST;
      
      
      if (filters?.category) {
        url = API_ENDPOINTS.PRODUCTS.BY_CATEGORY(filters.category);
      }
      
      const response = await axiosInstance.get<Product[]>(url);
      let products = response.data;
      
     
      if (filters?.search) {
        const searchLower = filters.search.toLowerCase();
        products = products.filter((p) =>
          p.title.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
        );
      }
      
      if (filters?.minPrice !== undefined) {
        products = products.filter((p) => p.price >= filters.minPrice!);
      }
      
      if (filters?.maxPrice !== undefined) {
        products = products.filter((p) => p.price <= filters.maxPrice!);
      }
      
      return products;
    },
    staleTime: 5 * 60 * 1000, // 5 minut
  });
};


export const useProduct = (id: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCT, id],
    queryFn: async (): Promise<Product> => {
      const response = await axiosInstance.get<Product>(
        API_ENDPOINTS.PRODUCTS.DETAIL(id)
      );
      return response.data;
    },
    enabled: !!id,
  });
};


export const useCategories = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES],
    queryFn: async (): Promise<string[]> => {
      const response = await axiosInstance.get<string[]>(
        API_ENDPOINTS.PRODUCTS.CATEGORIES
      );
      return response.data;
    },
    staleTime: 10 * 60 * 1000, // 10 minut
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (product: Omit<Product, 'id' | 'rating'>) => {
      const response = await axiosInstance.post<Product>(
        API_ENDPOINTS.PRODUCTS.LIST,
        product
      );
      return response.data;
    },
    onSuccess: () => {
      
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
    },
  });
};


export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Product> }) => {
      const response = await axiosInstance.put<Product>(
        API_ENDPOINTS.PRODUCTS.DETAIL(id),
        data
      );
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCT, variables.id] });
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      await axiosInstance.delete(API_ENDPOINTS.PRODUCTS.DETAIL(id));
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS] });
    },
  });
};
