import { AxiosResponse } from "axios";
import { ApiResponse, ApiErrorResponse, Result } from "./ApiResponse";

//wrapper for repository api calls
export const ApiRequestFlow = async <T>(apiCall: () => Promise<AxiosResponse<ApiResponse<T>>>): Promise<Result<ApiResponse<T>>> => {
    try {
        const response = await apiCall();
        return { kind: 'success', data: response.data };
    } catch (error: any) {
        const message = error.response?.data?.message || error.message || 'API request failed';
        return { kind: 'error', error: { message, title: 'Error' } };
    }
}