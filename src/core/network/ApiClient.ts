import axios, { AxiosInstance } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export enum BaseUrl {
    MAIN = 'https://api.coffeehub.com',
    PAYMENT = 'https://payment.coffeehub.com',
    NOTIFICATION = 'https://notifications.coffeehub.com',
}

const createApiClient = (baseUrl: BaseUrl, authenticated: boolean = false): AxiosInstance => {
    const client = axios.create({
        baseURL: baseUrl,
        timeout: 15000,
    });

    // Request interceptor — attach headers
    client.interceptors.request.use(
        async (config) => {
            config.headers['Content-Type'] = 'application/json';
            config.headers['Accept'] = 'application/json';

            if (authenticated) {
                const token = await AsyncStorage.getItem('auth_token');
                if (token) {
                    config.headers['Authorization'] = `Bearer ${token}`;
                }
            }

            return config;
        },
        (error) => Promise.reject(error)
    );

    // Response interceptor — handle common errors
    client.interceptors.response.use(
        (response) => response,
        async (error) => {
            if (error.response?.status === 401) {
                await AsyncStorage.removeItem('auth_token');
            }
            return Promise.reject(error);
        }
    );

    return client;
};

// Main service
export const publicApi = createApiClient(BaseUrl.MAIN, false);
export const authApi = createApiClient(BaseUrl.MAIN, true);

// Payment service
export const paymentApi = createApiClient(BaseUrl.PAYMENT, true);

// Notification service
export const notificationApi = createApiClient(BaseUrl.NOTIFICATION, true);
