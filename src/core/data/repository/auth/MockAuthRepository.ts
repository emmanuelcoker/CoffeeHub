import { AuthRepository } from "./AuthRepository";
import { ApiResponse, Result } from "@/src/core/network/ApiResponse";
import { LoginResponse } from "@/src/models/auth/LoginResponse";
import { CreateUserRequest } from "@/src/models/auth/CreateUserRequest";
import { LoginRequest } from "@/src/models/auth/LoginRequest";

const mockLoginResponse: LoginResponse = {
    token: 'mock-jwt-token-123456',
    user: {
        id: '1',
        name: 'John Doe',
        email: 'john@coffeehub.com',
    },
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class MockAuthRepository implements AuthRepository {
    async createProfile(request: CreateUserRequest): Promise<Result<ApiResponse<LoginResponse>>> {
        await delay(1000);
        return {
            kind: 'success',
            data: {
                status: true,
                message: 'Account created successfully',
                data: { ...mockLoginResponse, user: { ...mockLoginResponse.user, email: request.email } },
            },
        };
    }

    async login(request: LoginRequest): Promise<Result<ApiResponse<LoginResponse>>> {
        await delay(1000);
        if(request.email.length < 5 || request.password.length < 5) {
            return {
                kind: 'error',
                error: {
                    title: 'Oops!',
                    message: 'Invalid email or password',
                },
            };
        }

        return {
            kind: 'success',
            data: {
                status: true,
                message: 'Login successful',
                data: { ...mockLoginResponse, user: { ...mockLoginResponse.user, email: request.email } },
            },
        };
    }
}
