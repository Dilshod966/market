
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/users',
    ME: '/auth/me',
  },
  
  PRODUCTS: {
    LIST: "/products",
    DETAIL: (id: string) => `/products/${id}`,
    CATEGORIES: '/products/categories',
    BY_CATEGORY: (category: string) => `/products/category/${category}`,
  },
  
  CART: {
    GET: '/carts/user',
    ADD: '/carts',
    UPDATE: (id: string) => `/carts/${id}`,
    DELETE: (id: string) => `/carts/${id}`,
  },
} as const;
