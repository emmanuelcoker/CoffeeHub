export const AuthEndpoints = {
    LOGIN: '/auth/login',
    SIGN_UP: '/auth/signup',
    FORGOT_PASSWORD: '/auth/forgot-password',
} as const;

export const CoffeeEndpoints = {
    GET_ALL: '/coffee',
    GET_BY_ID: (id: string) => `/coffee/${id}`,
    GET_CATEGORIES: '/coffee/categories',
} as const;

export const PickupEndpoints = {
    GET_LOCATIONS: '/pickup/locations',
} as const;

export const OrderEndpoints = {
    GET_ALL: '/orders',
    PLACE: '/orders',
} as const;
