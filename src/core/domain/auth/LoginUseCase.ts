import { AuthRepository } from "../../data/repository/auth/AuthRepository";
import { Result } from "../../network/ApiResponse";
import { LoginRequest } from "@/src/models/auth/LoginRequest";
import { LoginResponse } from "@/src/models/auth/LoginResponse";

export class LoginUseCase {
    constructor(private authRepository: AuthRepository) {}

    async execute(request: LoginRequest): Promise<Result<LoginResponse>> {
        const result = await this.authRepository.login(request);

        if (result.kind === 'error') {
            return result;
        }

        if (!result.data.status) {
            return { kind: 'error', error: { message: result.data.message || 'Failed to login', title: 'Error' } };
        }

        return { kind: 'success', data: result.data.data };
    }
}
