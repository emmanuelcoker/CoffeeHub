import { CreateUserRequest } from "@/src/models/auth/CreateUserRequest";
import { AuthRepository } from "./AuthRepository";
import { ApiResponse, Result } from "@/src/core/network/ApiResponse";
import { LoginResponse } from "@/src/models/auth/LoginResponse";
import { LoginRequest } from "@/src/models/auth/LoginRequest";
import { ApiRequestFlow } from "@/src/core/network/ApiRequestFlow";
import { publicApi } from "@/src/core/network/ApiClient";
import { AuthEndpoints } from "@/src/core/network/ApiEndpoints";

export class AuthRepositoryImpl implements AuthRepository  {
    async createProfile(request: CreateUserRequest): Promise<Result<ApiResponse<LoginResponse>>> {
        return ApiRequestFlow<LoginResponse>(() =>
            publicApi.post(AuthEndpoints.SIGN_UP, request)
        );
    }

    async login(request: LoginRequest): Promise<Result<ApiResponse<LoginResponse>>> {
        return ApiRequestFlow<LoginResponse>(() =>
            publicApi.post(AuthEndpoints.LOGIN, request)
        );
    }
}