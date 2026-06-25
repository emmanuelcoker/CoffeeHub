import { ApiResponse, Result } from "@/src/core/network/ApiResponse";
import { CreateUserRequest } from "@/src/models/auth/CreateUserRequest";
import { LoginRequest } from "@/src/models/auth/LoginRequest";
import { LoginResponse } from "@/src/models/auth/LoginResponse";

export interface AuthRepository {
    
    createProfile(request: CreateUserRequest): Promise<Result<ApiResponse<LoginResponse>>>;

    login(request: LoginRequest): Promise<Result<ApiResponse<LoginResponse>>>;

}