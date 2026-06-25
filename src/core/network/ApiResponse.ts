
//api response generic wrapper
export interface ApiResponse<T> {
    status: boolean;
    message: string;
    data: T;
}

export interface ApiErrorResponse {
    message: string;
    title: string;
}


//Result sealed interface for handling success and error cases
export type Result<T> =
    | { kind: 'success'; data: T }
    | { kind: 'error'; error: ApiErrorResponse }

// export const Result = {
//     success: <T>(data: T): Result<T> => ({ kind: 'success', data }),
//     error: <T>(error: ApiErrorResponse): Result<T> => ({ kind: 'error', error }),
// }

